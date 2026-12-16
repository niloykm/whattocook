import { z } from "zod/v4";
import { parseQuantity } from "@/lib/quantity";

const BilingualTextSchema = z.object({
  en: z.string().trim().min(1),
  bn: z.string().trim().min(1),
});

function coercePositiveNumber(val: unknown): unknown {
  if (typeof val === "number") return val;
  if (typeof val === "string") {
    const parsed = parseQuantity(val);
    if (parsed.kind === "number") return parsed.value;
    if (parsed.kind === "range") return (parsed.min + parsed.max) / 2;
  }
  return val;
}

export const GeneratedRecipeSchema = z.object({
  title: BilingualTextSchema,
  tagline: BilingualTextSchema,
  cuisine: z.string().trim().min(1).max(60),
  prepTime: z.coerce.number().int().min(0).max(480),
  cookTime: z.coerce.number().int().min(1).max(480),
  servings: z.coerce.number().int().min(1).max(24).optional(),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  spiceLevel: BilingualTextSchema,
  macros: z.object({
    calories: z.coerce.number().min(0).max(5000),
    protein: z.coerce.number().min(0).max(500),
    carbs: z.coerce.number().min(0).max(500),
    fats: z.coerce.number().min(0).max(500),
  }),
  ingredients: z
    .array(
      z.object({
        name: BilingualTextSchema,
        quantity: z.preprocess(
          coercePositiveNumber,
          z.number().positive().max(10000)
        ),
        unit: BilingualTextSchema,
        notes: BilingualTextSchema.optional(),
      })
    )
    .min(3, "At least 3 ingredients are required")
    .max(30),
  steps: z
    .array(
      z.object({
        step_number: z.coerce.number().int().min(1),
        instruction: BilingualTextSchema,
        timerMinutes: z.coerce.number().int().min(1).max(480).optional(),
        tip: BilingualTextSchema.optional(),
      })
    )
    .min(3, "At least 3 cooking steps are required")
    .max(20),
  substitutions: z
    .array(
      z.object({
        ingredient: BilingualTextSchema,
        substitute: BilingualTextSchema,
        reason: BilingualTextSchema,
      })
    )
    .max(10)
    .default([]),
  chefTips: BilingualTextSchema,
});

export type ValidatedGeneratedRecipe = z.infer<typeof GeneratedRecipeSchema>;

export const GenerateRecipeRequestSchema = z.object({
  ingredients: z
    .array(z.string().trim().min(1).max(60))
    .min(1, "Please provide between 1 and 30 ingredients")
    .max(30, "Please provide between 1 and 30 ingredients"),
  diet: z.string().trim().min(1).max(40).optional(),
  language: z.enum(["en", "bn"]).optional(),
  servings: z.coerce.number().int().min(1).max(12).optional(),
});
