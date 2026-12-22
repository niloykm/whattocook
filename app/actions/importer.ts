import { YoutubeTranscript } from "youtube-transcript";
import { GoogleGenerativeAI } from "@google/generative-ai";
import prisma from "@/lib/prisma";
import { findOrCreateIngredientSmart } from "@/lib/ingredientMatcher";
import { RecipeImportSchema, autoFixRecipeImport } from "@/lib/validation/schemas";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const MAX_RETRIES = 3;

interface ImportResult {
  success: boolean;
  recipe?: any;
  preview?: any;
  ingredientMatches?: Array<{
    input: string;
    matched: string;
    confidence: number;
    matchType: string;
    isNew: boolean;
  }>;
  warnings?: string[];
  error?: string;
}

/**
 * Extract YouTube video ID from a URL or raw ID string.
 */
function extractYouTubeId(urlOrId: string): string | null {
  const s = urlOrId.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  const patterns = [
    /[?&]v=([A-Za-z0-9_-]{11})/,
    /youtu\.be\/([A-Za-z0-9_-]{11})/,
    /embed\/([A-Za-z0-9_-]{11})/,
    /shorts\/([A-Za-z0-9_-]{11})/,
  ];
  for (const p of patterns) {
    const m = s.match(p);
    if (m) return m[1];
  }
  return null;
}

function formatOffset(offsetSeconds: number): string {
  const totalSec = Math.max(0, Math.floor(offsetSeconds || 0));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Call Gemini with JSON mode and retry logic (passes validation/parse issues back).
 */
async function callGeminiWithRetry(
  transcript: string,
  videoId: string,
  attempt: number = 1,
  previousError?: string
): Promise<Record<string, unknown>> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.3,
    },
  });

  const retryHint = previousError
    ? `\n- IMPORTANT: Previous attempt failed validation with: ${previousError}. Fix these exact fields and return complete valid JSON.`
    : "";

  const prompt = `
Act as a professional chef and data engineer.
Below is a timestamped transcript from a cooking video. Extract the recipe and return ONLY a valid JSON object with no markdown fences.

REQUIRED JSON SCHEMA:
{
  "slug": "url-friendly-lowercase-hyphenated",
  "title_en": "English Title",
  "title_bn": "English Title",
  "cuisine": "e.g. Bengali, Indian, Italian",
  "category": "e.g. Main Course, Dessert, Snack",
  "foodCategory": "EXACTLY ONE OF: Savory, Sweet, Spicy, Sour, Dessert, Drinks, Appetizer, Soup, Salad",
  "difficulty": "EXACTLY ONE OF: Easy, Medium, Hard",
  "prep_time": <number in minutes>,
  "cook_time": <number in minutes>,
  "servings": <number>,
  "ingredients": [
    {
      "name_en": "English name",
      "name_bn": "English name",
      "quantity": "e.g. 2, 1/2",
      "unit_en": "e.g. cups, tablespoons, pieces",
      "unit_bn": "e.g. cups, tablespoons, pieces",
      "notes_en": "optional notes",
      "notes_bn": "optional notes"
    }
  ],
  "steps": [
    {
      "step_number": 1,
      "instruction_en": "English instruction",
      "instruction_bn": "English instruction",
      "timestamp": "1:20"
    }
  ],
  "blogContent": {
    "intro_en": "...", "intro_bn": "...",
    "what_makes_it_special_en": "...", "what_makes_it_special_bn": "...",
    "cooking_tips_en": "...", "cooking_tips_bn": "...",
    "serving_en": "...", "serving_bn": "...",
    "storage_en": "...", "storage_bn": "...",
    "full_blog_en": "A detailed blog post (min 100 words)",
    "full_blog_bn": "A detailed blog post (min 100 words)"
  }
}

RULES:
- Write all fields in clear, natural English (duplicate English strings into *_bn fields for database compatibility).
- Use simple, common ingredient names (e.g. "salt" not "Indian mineral water").
- Return ONLY the JSON. No prose, no markdown fences.
- All string fields must be non-empty.
- Timestamps should match the [MM:SS] cues in the transcript.${retryHint}

TRANSCRIPT:
${transcript.slice(0, 24000)}`;

  let parsed: Record<string, unknown>;
  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    let text = response.text();
    text = text.replace(/```json|```/gi, "").trim();
    text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, "$2");

    try {
      parsed = JSON.parse(text);
    } catch {
      const firstBrace = text.indexOf("{");
      const lastBrace = text.lastIndexOf("}");
      if (firstBrace >= 0 && lastBrace > firstBrace) {
        parsed = JSON.parse(text.substring(firstBrace, lastBrace + 1));
      } else {
        throw new Error("No JSON object found in Gemini response");
      }
    }
  } catch (parseErr) {
    const msg = parseErr instanceof Error ? parseErr.message : "Invalid JSON response";
    if (attempt < MAX_RETRIES) {
      console.warn(`[Import] Parse failed on attempt ${attempt}, retrying:`, msg);
      return callGeminiWithRetry(transcript, videoId, attempt + 1, msg);
    }
    throw new Error(`Gemini output could not be parsed after ${MAX_RETRIES} attempts`);
  }

  // Inject canonical YouTube fields BEFORE running RecipeImportSchema.safeParse
  parsed.youtube_id = videoId;
  parsed.youtube_url = `https://www.youtube.com/watch?v=${videoId}`;
  parsed.image = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  // Auto-fix and validate
  const { fixed, warnings } = autoFixRecipeImport(parsed);

  const validation = RecipeImportSchema.safeParse(fixed);
  if (!validation.success) {
    const issues = validation.error.issues
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join("; ");
    if (attempt < MAX_RETRIES) {
      console.warn(`[Import] Validation failed on attempt ${attempt}, retrying:`, issues);
      return callGeminiWithRetry(transcript, videoId, attempt + 1, issues);
    }
    throw new Error(`Gemini output failed validation after ${MAX_RETRIES} attempts: ${issues}`);
  }

  return { ...validation.data, _warnings: warnings };
}

/**
 * Import recipe from YouTube - supports preview mode.
 * Intended to be called only from admin-authenticated server routes.
 */
export async function importRecipeFromYoutube(
  videoIdOrUrl: string,
  options: { preview?: boolean } = {}
): Promise<ImportResult> {
  try {
    const videoId = extractYouTubeId(videoIdOrUrl);
    if (!videoId) {
      return { success: false, error: "Invalid YouTube video ID or URL" };
    }

    // Check if already imported
    const exists = await prisma.recipe.findFirst({
      where: { youtube_id: videoId },
    });
    if (exists) {
      return {
        success: false,
        error: `This video has already been imported as "${exists.title_en}". You cannot import the same video twice.`,
      };
    }

    // Fetch transcript with [MM:SS] offsets
    let transcript: string;
    try {
      const transcriptItems = await YoutubeTranscript.fetchTranscript(videoId);
      transcript = transcriptItems
        .map((t) => `[${formatOffset(t.offset)}] ${t.text}`)
        .join(" ");
    } catch {
      return {
        success: false,
        error: "Failed to fetch transcript. Make sure the video has captions enabled.",
      };
    }

    if (transcript.length < 50) {
      return {
        success: false,
        error: "Transcript is too short. The video may not have adequate captions.",
      };
    }

    // Call Gemini with retry
    const geminiResult = await callGeminiWithRetry(transcript, videoId);
    const warnings = (geminiResult._warnings as string[]) || [];
    delete geminiResult._warnings;

    const recipeData = geminiResult as any;

    const ingredientMatches: ImportResult["ingredientMatches"] = [];
    const resolvedIngredients = await Promise.all(
      recipeData.ingredients.map(async (ing: any) => {
        const result = await findOrCreateIngredientSmart({
          name_en: ing.name_en,
          name_bn: ing.name_bn,
          img: "",
          phonetic: [],
        });

        ingredientMatches.push({
          input: ing.name_en,
          matched: result.ingredient.name_en,
          confidence: result.isNew ? 0 : 1,
          matchType: result.matchType,
          isNew: result.isNew,
        });

        return {
          ingredient_id: result.ingredient.id,
          quantity: ing.quantity || "",
          unit_en: ing.unit_en || "",
          unit_bn: ing.unit_bn || "",
          notes_en: ing.notes_en || null,
          notes_bn: ing.notes_bn || null,
        };
      })
    );

    // Preview mode: return data without saving
    if (options.preview) {
      return {
        success: true,
        preview: recipeData,
        ingredientMatches,
        warnings,
      };
    }

    // Save to database
    const createdRecipe = await prisma.recipe.create({
      data: {
        slug: recipeData.slug,
        title_en: recipeData.title_en,
        title_bn: recipeData.title_bn,
        image: recipeData.image,
        youtube_url: recipeData.youtube_url,
        youtube_id: videoId,
        cuisine: recipeData.cuisine,
        category: recipeData.category,
        foodCategory: recipeData.foodCategory || "Savory",
        difficulty: recipeData.difficulty,
        prep_time: recipeData.prep_time,
        cook_time: recipeData.cook_time,
        servings: recipeData.servings,
        ingredients: { create: resolvedIngredients },
        steps: {
          create: recipeData.steps.map((s: any) => ({
            step_number: s.step_number,
            instruction_en: s.instruction_en,
            instruction_bn: s.instruction_bn,
            timestamp: s.timestamp || null,
          })),
        },
        blogContent: recipeData.blogContent
          ? { create: recipeData.blogContent }
          : undefined,
      },
    });

    return {
      success: true,
      recipe: createdRecipe,
      ingredientMatches,
      warnings,
    };
  } catch (error) {
    console.error("[Import] Error:", error);
    return {
      success: false,
      error: "Failed to import recipe from YouTube.",
    };
  }
}
