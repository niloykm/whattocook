import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { synthesizeRecipe, GeneratedRecipe } from "@/lib/aiChefEngine";

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ingredients = [], diet = "High Protein", language = "en", servings = 2 } = body;

    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return NextResponse.json(
        { error: "Please provide at least one ingredient" },
        { status: 400 }
      );
    }

    // Try Gemini if API key is present
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        // Attempt using available models in order
        const modelNames = ["gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-flash-latest"];
        
        let rawText = "";
        for (const modelName of modelNames) {
          try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const prompt = `You are an elite bilingual executive chef and nutritionist.
Given these available pantry ingredients: ${ingredients.join(", ")}.
Target diet: ${diet}.
Target servings: ${servings}.

Invent a mouth-watering, practical recipe using primarily these ingredients.
Output ONLY valid JSON matching this exact TypeScript structure without markdown fences:
{
  "title": { "en": "English Name", "bn": "বাংলা নাম" },
  "tagline": { "en": "Appetizing 1-sentence description", "bn": "বাংলা বিবরণ" },
  "cuisine": "Cuisine type",
  "prepTime": 10,
  "cookTime": 15,
  "difficulty": "Easy",
  "spiceLevel": { "en": "Medium Spice", "bn": "মাঝারি ঝাল" },
  "macros": { "calories": 420, "protein": 32, "carbs": 24, "fats": 14 },
  "ingredients": [
    {
      "name": { "en": "Ingredient", "bn": "উপকরণ" },
      "quantity": 2,
      "unit": { "en": "tbsp", "bn": "টেবিল চামচ" },
      "notes": { "en": "optional note", "bn": "নোট" }
    }
  ],
  "steps": [
    {
      "step_number": 1,
      "instruction": { "en": "Step instruction", "bn": "ধাপ বিবরণ" },
      "timerMinutes": 5
    }
  ],
  "substitutions": [
    {
      "ingredient": { "en": "Missing item", "bn": "অনুপস্থিত উপকরণ" },
      "substitute": { "en": "Alternative", "bn": "বিকল্প" },
      "reason": { "en": "Why it works", "bn": "কারণ" }
    }
  ],
  "chefTips": { "en": "Pro culinary tip", "bn": "টিপস" }
}`;

            const result = await Promise.race([
              model.generateContent(prompt),
              new Promise((_, reject) =>
                setTimeout(() => reject(new Error("Gemini timeout")), 6000)
              ),
            ]);

            const res = (result as any).response;
            rawText = res.text();
            if (rawText) break;
          } catch (modelErr) {
            // try next model
            continue;
          }
        }

        if (rawText) {
          const cleanJson = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
          const parsed = JSON.parse(cleanJson);
          const fullRecipe: GeneratedRecipe = {
            id: `ai-gemini-${Date.now()}`,
            title: parsed.title,
            title_en: parsed.title?.en || "AI Dish",
            title_bn: parsed.title?.bn || "এআই রেসিপি",
            tagline: parsed.tagline,
            cuisine: parsed.cuisine || "Fusion",
            category: "AI Chef Invented",
            diet,
            prepTime: parsed.prepTime || 10,
            cookTime: parsed.cookTime || 15,
            totalTime: (parsed.prepTime || 10) + (parsed.cookTime || 15),
            servings,
            difficulty: parsed.difficulty || "Easy",
            spiceLevel: parsed.spiceLevel || { en: "Medium Spice", bn: "মাঝারি ঝাল" },
            macros: parsed.macros || { calories: 400, protein: 25, carbs: 35, fats: 15 },
            ingredients: parsed.ingredients || [],
            steps: parsed.steps || [],
            substitutions: parsed.substitutions || [],
            chefTips: parsed.chefTips || { en: "Serve immediately for optimal flavor.", bn: "সেরা স্বাদের জন্য সাথে সাথে গরম পরিবেশন করুন।" },
            isAiGenerated: true,
            createdAt: new Date().toISOString(),
          };

          return NextResponse.json({ success: true, recipe: fullRecipe, engine: "gemini" });
        }
      } catch (geminiError) {
        console.warn("Gemini generation failed, smoothly engaging culinary synthesis fallback:", geminiError);
      }
    }

    // Guaranteed 100% resilient fallback: Local Culinary Synthesis Engine
    const synthesized = synthesizeRecipe({ ingredients, diet, language, servings });
    return NextResponse.json({ success: true, recipe: synthesized, engine: "culinary-synthesis-core" });
  } catch (error: any) {
    console.error("Critical error in /api/generate-recipe:", error);
    // Even on total catch, synthesize a fallback rather than 500!
    const fallback = synthesizeRecipe({ ingredients: ["Egg", "Onion"] });
    return NextResponse.json({ success: true, recipe: fallback, engine: "fallback" });
  }
}
