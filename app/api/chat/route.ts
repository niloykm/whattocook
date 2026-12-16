import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { z } from "zod/v4";
import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { getClientIp, rateLimit, tooManyRequests } from "@/lib/rateLimit";

const ChatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(2000),
      })
    )
    .min(1)
    .max(50),
  language: z.enum(["en", "bn"]).optional(),
});

// Simple timeout helper for promises (non-cancellable for SDK calls)
function withTimeout<T>(p: T | Promise<T>, ms = 10000): Promise<T> {
  const promise = Promise.resolve(p);
  return Promise.race([
    promise,
    new Promise<T>((_, rej) =>
      setTimeout(() => rej(new Error(`Operation timed out after ${ms}ms`)), ms)
    ),
  ]);
}

function normalizeStr(s?: string): string {
  if (!s) return "";
  const banglaDigits = "০১২৩৪৫৬৭৮৯";
  const latinDigits = "0123456789";
  let out = s
    .toLowerCase()
    .trim()
    .replace(/[.,()\[\]"']/g, "")
    .replace(/–|—/g, "-")
    .replace(/\s+/g, " ");
  out = out
    .split("")
    .map((c) => {
      const idx = banglaDigits.indexOf(c);
      return idx >= 0 ? latinDigits[idx] : c;
    })
    .join("");
  return out;
}

// --- Tools/Functions for Gemini ---

async function findRecipesByIngredients(ingredients: string[]) {
  const userIngredients = ingredients.map(normalizeStr).filter(Boolean).slice(0, 20);
  if (userIngredients.length === 0) return [];

  const orConditions: Prisma.IngredientWhereInput[] = [];
  for (const ui of userIngredients) {
    orConditions.push({ name_en: { contains: ui, mode: "insensitive" } });
    orConditions.push({ name_bn: { contains: ui, mode: "insensitive" } });
  }

  const matchingIngredients = await prisma.ingredient.findMany({
    where: { OR: orConditions },
    select: { id: true },
    take: 100,
  });
  const ingredientIds = matchingIngredients.map((i) => i.id);
  if (ingredientIds.length === 0) return [];

  const rows: any[] = await prisma.$queryRaw(Prisma.sql`
    SELECT r.slug, r.title_en, r.title_bn, COUNT(DISTINCT ri.ingredient_id) AS matched_count,
      (SELECT COUNT(*) FROM "RecipeIngredient" ri2 WHERE ri2.recipe_id = r.id) AS total_ingredients
    FROM "Recipe" r
    JOIN "RecipeIngredient" ri ON ri.recipe_id = r.id
    WHERE ri.ingredient_id IN (${Prisma.join(ingredientIds.map((id) => Prisma.sql`${id}`))})
    GROUP BY r.id
    HAVING COUNT(DISTINCT ri.ingredient_id) > 0
    ORDER BY (COUNT(DISTINCT ri.ingredient_id)::float / GREATEST(1, (SELECT COUNT(*) FROM "RecipeIngredient" ri2 WHERE ri2.recipe_id = r.id))) DESC
    LIMIT 5
  `);

  return rows.map((r) => ({
    title_en: r.title_en,
    title_bn: r.title_bn,
    slug: r.slug,
    matchCount: Number(r.matched_count),
    totalIngredients: Number(r.total_ingredients),
    matchPercent: Number(r.matched_count) / Math.max(1, Number(r.total_ingredients)),
  }));
}

async function getRecipeDetails(slug: string, language: "en" | "bn") {
  const recipe = await prisma.recipe.findUnique({
    where: { slug },
    include: {
      ingredients: {
        include: {
          ingredient: {
            select: {
              id: true,
              name_en: true,
              name_bn: true,
            },
          },
        },
      },
      steps: { orderBy: { step_number: "asc" } },
    },
  });

  if (!recipe) return { error: "Recipe not found" };

  return {
    title_en: recipe.title_en,
    title_bn: recipe.title_bn,
    cuisine: recipe.cuisine,
    servings: recipe.servings,
    prep_time: recipe.prep_time,
    cook_time: recipe.cook_time,
    ingredients: recipe.ingredients.map((ri) => ({
      en: `${ri.quantity} ${ri.unit_en} ${ri.ingredient.name_en}`.trim(),
      bn: `${ri.quantity} ${ri.unit_bn || ri.unit_en} ${ri.ingredient.name_bn || ri.ingredient.name_en}`.trim(),
    })),
    steps: recipe.steps.map((s) => ({
      step: s.step_number,
      instruction: language === "bn" ? s.instruction_bn || s.instruction_en : s.instruction_en,
      instruction_en: s.instruction_en,
      instruction_bn: s.instruction_bn,
      timestamp: s.timestamp,
    })),
    youtube_url: recipe.youtube_url,
  };
}

async function searchRecipes(filters: {
  cuisine?: string;
  category?: string;
  foodCategory?: string;
  difficulty?: string;
  maxTime?: number;
}) {
  const where: Prisma.RecipeWhereInput = {};
  if (filters.cuisine) where.cuisine = { contains: filters.cuisine, mode: "insensitive" };
  if (filters.category) where.category = { contains: filters.category, mode: "insensitive" };
  if (filters.foodCategory) where.foodCategory = { contains: filters.foodCategory, mode: "insensitive" };
  if (filters.difficulty) where.difficulty = filters.difficulty;

  let recipes = await prisma.recipe.findMany({ where, take: 10 });

  if (typeof filters.maxTime === "number" && filters.maxTime > 0) {
    recipes = recipes.filter((r) => r.prep_time + r.cook_time <= filters.maxTime!);
  }

  return recipes.map((r) => ({
    title_en: r.title_en,
    title_bn: r.title_bn,
    slug: r.slug,
    cuisine: r.cuisine,
  }));
}

async function getAppMetadata() {
  const cuisines = await prisma.recipe.findMany({ select: { cuisine: true }, distinct: ["cuisine"], take: 30 });
  const categories = await prisma.recipe.findMany({ select: { category: true }, distinct: ["category"], take: 30 });
  const ingredients = await prisma.ingredient.findMany({ select: { name_en: true, name_bn: true }, take: 20 });

  return {
    cuisines: cuisines.map((c) => c.cuisine),
    categories: categories.map((c) => c.category),
    sampleIngredients: ingredients.map((i) => ({ en: i.name_en, bn: i.name_bn })),
  };
}

async function searchIngredientsByName(name: string) {
  const ingredients = await prisma.ingredient.findMany({
    where: {
      OR: [
        { name_en: { contains: name, mode: "insensitive" } },
        { name_bn: { contains: name, mode: "insensitive" } },
      ],
    },
    take: 5,
    select: {
      name_en: true,
      name_bn: true,
    },
  });
  return ingredients;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rl = rateLimit(`chat:${ip}`, 20, 60_000);
  if (!rl.ok) return tooManyRequests(rl.retryAfterSec);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "AI assistant is not configured on this server." },
      { status: 503 }
    );
  }

  try {
    const rawBody = await req.json().catch(() => null);
    const parsed = ChatRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid chat request" },
        { status: 400 }
      );
    }

    const messages = parsed.data.messages;
    const language = parsed.data.language ?? "en";

    const sysPrompt = `You are an expert culinary assistant for 'What to Cook' (whattocook).

PRIMARY GOALS:
1. Helping users find recipes based on what they have (using findRecipesByIngredients).
2. Providing detailed instructions for recipes (using getRecipeDetails).
3. Suggesting substitutions for missing ingredients (Expert Chef mode).
4. Navigating the app's cuisines/categories (using searchRecipes and getAppMetadata).

GUIDELINES:
- User Language: ${language === "bn" ? "Bengali (বাংলা)" : "English"}. Respond in this language.
- Formatting: Use Markdown for bolding, lists, and links.
- Links: ALWAYS format recipe links as: [Recipe Title](/recipes/slug).
- Ingredients: If suggesting a recipe, mention matching ingredients vs missing ones.
- Be professional, warm, and helpful like a personal chef.
- If you use a tool, explain the results naturally to the user.`;

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: sysPrompt,
      tools: [
        {
          functionDeclarations: [
            {
              name: "findRecipesByIngredients",
              description: "Search for recipes based on a list of ingredients user has.",
              parameters: {
                type: SchemaType.OBJECT,
                properties: {
                  ingredients: {
                    type: SchemaType.ARRAY,
                    items: { type: SchemaType.STRING },
                    description: "List of ingredients.",
                  },
                },
                required: ["ingredients"],
              },
            },
            {
              name: "getRecipeDetails",
              description: "Get details for a specific recipe using its slug.",
              parameters: {
                type: SchemaType.OBJECT,
                properties: {
                  slug: { type: SchemaType.STRING },
                },
                required: ["slug"],
              },
            },
            {
              name: "searchRecipes",
              description: "Flexible search for recipes based on cuisine, category, or time.",
              parameters: {
                type: SchemaType.OBJECT,
                properties: {
                  cuisine: { type: SchemaType.STRING },
                  category: { type: SchemaType.STRING },
                  foodCategory: { type: SchemaType.STRING },
                  difficulty: { type: SchemaType.STRING },
                  maxTime: { type: SchemaType.NUMBER },
                },
              },
            },
            {
              name: "getAppMetadata",
              description: "Get available cuisines, categories, and some ingredient names to better understand the app's database.",
              parameters: {
                type: SchemaType.OBJECT,
                properties: {},
              },
            },
            {
              name: "searchIngredientsByName",
              description: "Search for specific ingredients in our database to see what we have.",
              parameters: {
                type: SchemaType.OBJECT,
                properties: {
                  name: { type: SchemaType.STRING },
                },
                required: ["name"],
              },
            },
          ],
        },
      ],
    });

    // Cap history to the most recent 6 messages (excluding the current user message)
    const historyLimit = 6;
    const priorMessages = messages.slice(
      Math.max(0, messages.length - 1 - historyLimit),
      messages.length - 1
    );
    const chat = model.startChat({
      history: priorMessages.map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      })),
      generationConfig: {
        maxOutputTokens: 1000,
      },
    });

    const userMessage = messages[messages.length - 1].content;

    let response: any;
    try {
      const result = await withTimeout(chat.sendMessage(userMessage), 12000);
      response = await withTimeout(result.response, 12000);
    } catch (err) {
      console.error("Chat API AI call error/timeout:", err);
      return NextResponse.json({ error: "AI request timed out or failed" }, { status: 504 });
    }

    // Check for function calls
    const call = response.candidates?.[0]?.content?.parts?.find((p: any) => p.functionCall);

    if (call && call.functionCall) {
      const { name, args } = call.functionCall;
      let toolResult: unknown;

      if (name === "findRecipesByIngredients") {
        const list = Array.isArray((args as any)?.ingredients)
          ? (args as any).ingredients.filter((x: unknown): x is string => typeof x === "string")
          : [];
        toolResult = await findRecipesByIngredients(list);
      } else if (name === "getRecipeDetails") {
        const slug = typeof (args as any)?.slug === "string" ? (args as any).slug : "";
        toolResult = await getRecipeDetails(slug, language);
      } else if (name === "searchRecipes") {
        toolResult = await searchRecipes((args as any) || {});
      } else if (name === "getAppMetadata") {
        toolResult = await getAppMetadata();
      } else if (name === "searchIngredientsByName") {
        const q = typeof (args as any)?.name === "string" ? (args as any).name : "";
        toolResult = await searchIngredientsByName(q);
      }

      try {
        const result2 = await withTimeout(
          chat.sendMessage([
            {
              functionResponse: {
                name,
                response: { result: toolResult },
              },
            },
          ]),
          12000
        );
        const finalResp = await withTimeout(result2.response, 12000);
        return NextResponse.json({ message: finalResp.text() });
      } catch (e) {
        console.error("Chat API tool call error/timeout:", e);
        return NextResponse.json({ error: "AI follow-up timed out" }, { status: 504 });
      }
    }

    return NextResponse.json({ message: response.text() });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
