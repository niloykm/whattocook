import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { synthesizeRecipe, GeneratedRecipe } from "@/lib/aiChefEngine";
import { getClientIp, rateLimit, tooManyRequests } from "@/lib/rateLimit";
import {
  GenerateRecipeRequestSchema,
  GeneratedRecipeSchema,
} from "@/lib/validation/generatedRecipe";

export const maxDuration = 30;

const GEMINI_MODELS = ["gemini-2.5-flash", "gemini-2.0-flash"] as const;

const SYSTEM_INSTRUCTION = `You are an elite bilingual (English & Bengali) executive chef and culinary nutritionist.
Return ONLY valid JSON matching the requested recipe schema.
Culinary & Accuracy Standards:
1. List realistic, practical ingredient quantities scaled accurately for the requested servings, and ensure EVERY ingredient referenced in the steps appears in the ingredients array (including cooking oil, water, salt, aromatics).
2. Write steps in true chronological cooking order. Every step must specify heat level (low, medium, medium-high, high), approximate time, and a concrete visual/texture doneness cue.
3. Provide accurate PER-SERVING macronutrient estimates (calories, protein, carbs, fats).
4. Provide natural, idiomatic Bengali translations for all "bn" fields.`;

function extractJsonObject(rawText: string): unknown {
  const cleaned = rawText.replace(/```json|```/gi, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
    }
    throw new Error("No valid JSON object found in model output");
  }
}

async function callGeminiRecipe(
  genAI: GoogleGenerativeAI,
  prompt: string
): Promise<string> {
  for (const modelName of GEMINI_MODELS) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        systemInstruction: SYSTEM_INSTRUCTION,
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.5,
        },
      });

      const result = await Promise.race([
        model.generateContent(prompt),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("Gemini timeout")), 7000)
        ),
      ]);

      const text = result.response.text();
      if (text && text.trim()) return text;
    } catch {
      // Try next configured model
      continue;
    }
  }
  throw new Error("All Gemini models failed or timed out");
}

function buildUserPrompt(
  ingredients: string[],
  diet: string,
  servings: number,
  previousIssues?: string[]
): string {
  const repairNote =
    previousIssues && previousIssues.length > 0
      ? `\n\nREPAIR NOTE: Your previous JSON response failed schema validation on these fields: ${previousIssues.join(
          "; "
        )}. Fix all issues and return a complete valid JSON object.`
      : "";

  return `Available pantry ingredients: ${ingredients.join(", ")}
Dietary goal: ${diet}
Target servings: ${servings}

Return a single JSON object with this exact shape:
{
  "title": { "en": "English Name", "bn": "বাংলা নাম" },
  "tagline": { "en": "1-sentence description", "bn": "বাংলা বিবরণ" },
  "cuisine": "Cuisine type",
  "prepTime": 10,
  "cookTime": 15,
  "servings": ${servings},
  "difficulty": "Easy" | "Medium" | "Hard",
  "spiceLevel": { "en": "Medium Spice", "bn": "মাঝারি ঝাল" },
  "macros": { "calories": 420, "protein": 32, "carbs": 24, "fats": 14 },
  "ingredients": [
    {
      "name": { "en": "Ingredient", "bn": "উপকরণ" },
      "quantity": 2,
      "unit": { "en": "tbsp", "bn": "টেবিল চামচ" },
      "notes": { "en": "prep cue", "bn": "নোট" }
    }
  ],
  "steps": [
    {
      "step_number": 1,
      "instruction": { "en": "Step with heat level, time, and doneness cue", "bn": "ধাপ বিবরণ" },
      "timerMinutes": 5
    }
  ],
  "substitutions": [
    {
      "ingredient": { "en": "Item", "bn": "উপকরণ" },
      "substitute": { "en": "Alternative", "bn": "বিকল্প" },
      "reason": { "en": "Why it works", "bn": "কারণ" }
    }
  ],
  "chefTips": { "en": "Pro culinary tip", "bn": "টিপস" }
}${repairNote}`;
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rl = rateLimit(`gen:${ip}`, 10, 60_000);
  if (!rl.ok) return tooManyRequests(rl.retryAfterSec);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const reqValidation = GenerateRecipeRequestSchema.safeParse(rawBody);
  if (!reqValidation.success) {
    return NextResponse.json(
      {
        error: reqValidation.error.issues[0]?.message || "Invalid request parameters",
      },
      { status: 400 }
    );
  }

  const ingredients = reqValidation.data.ingredients;
  const diet = reqValidation.data.diet ?? "High Protein";
  const language = reqValidation.data.language ?? "en";
  const servings = reqValidation.data.servings ?? 2;

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      const genAI = new GoogleGenerativeAI(apiKey);
      let validationIssues: string[] | undefined;

      // Attempt 1 + at most 1 retry with validation feedback
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const prompt = buildUserPrompt(ingredients, diet, servings, validationIssues);
          const rawText = await callGeminiRecipe(genAI, prompt);
          const parsedJson = extractJsonObject(rawText);
          const validated = GeneratedRecipeSchema.safeParse(parsedJson);

          if (validated.success) {
            const data = validated.data;
            const fullRecipe: GeneratedRecipe = {
              id: `ai-gemini-${Date.now()}`,
              title: data.title,
              title_en: data.title.en,
              title_bn: data.title.bn,
              tagline: data.tagline,
              cuisine: data.cuisine,
              category: "AI Chef Invented",
              diet,
              prepTime: data.prepTime,
              cookTime: data.cookTime,
              totalTime: data.prepTime + data.cookTime,
              servings: data.servings ?? servings,
              difficulty: data.difficulty,
              spiceLevel: data.spiceLevel,
              macros: data.macros,
              ingredients: data.ingredients,
              steps: data.steps,
              substitutions: data.substitutions,
              chefTips: data.chefTips,
              isAiGenerated: true,
              createdAt: new Date().toISOString(),
            };
            return NextResponse.json({
              success: true,
              recipe: fullRecipe,
              engine: "gemini",
            });
          }

          validationIssues = validated.error.issues.map(
            (i) => `${i.path.join(".") || "root"}: ${i.message}`
          );
          console.warn(
            `[generate-recipe] Attempt ${attempt} schema validation failed:`,
            validationIssues.join("; ")
          );
        } catch (attemptErr) {
          console.warn(
            `[generate-recipe] Gemini attempt ${attempt} failed, engaging fallback if exhausted:`,
            attemptErr instanceof Error ? attemptErr.message : "unknown"
          );
          if (attempt === 1) {
            validationIssues = ["Output must be a single valid JSON object matching the schema."];
          }
        }
      }
    }

    // Resilient fallback: Deterministic Culinary Synthesis Engine
    const synthesized = synthesizeRecipe({ ingredients, diet, language, servings });
    return NextResponse.json({
      success: true,
      recipe: synthesized,
      engine: "culinary-synthesis-core",
    });
  } catch (error) {
    console.error("Critical error in /api/generate-recipe:", error);
    return NextResponse.json(
      { error: "Unable to generate recipe right now. Please try again." },
      { status: 500 }
    );
  }
}
