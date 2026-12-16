import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { matchRecipesByPantry, SEED_RECIPES } from "@/data/recipesData";
import { SearchByIngredientsSchema } from "@/lib/validation/schemas";
import { getClientIp, rateLimit, tooManyRequests } from "@/lib/rateLimit";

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

function itemMatches(a: string, b: string): boolean {
  if (!a || !b) return false;
  return a.includes(b) || b.includes(a);
}

// POST /api/recipes/search-by-ingredients
export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rl = rateLimit(`search-ing:${ip}`, 30, 60_000);
  if (!rl.ok) return tooManyRequests(rl.retryAfterSec);

  try {
    const rawBody = await request.json().catch(() => null);
    const parsed = SearchByIngredientsSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid ingredients payload" },
        { status: 400 }
      );
    }

    const { ingredients, page = 1, limit = 24, excludeAllergens } = parsed.data;
    const cappedLimit = Math.min(50, Math.max(1, limit));
    const safePage = Math.max(1, page);
    const allergenSet = new Set(excludeAllergens || []);

    try {
      const userIngredients = ingredients.map(normalizeStr).filter(Boolean);

      const recipes = await prisma.recipe.findMany({
        take: 250,
        select: {
          id: true,
          slug: true,
          title_en: true,
          title_bn: true,
          image: true,
          cuisine: true,
          category: true,
          difficulty: true,
          prep_time: true,
          cook_time: true,
          servings: true,
          createdAt: true,
          ingredients: {
            include: {
              ingredient: {
                select: {
                  id: true,
                  name_en: true,
                  name_bn: true,
                  img: true,
                },
              },
            },
          },
        },
      });

      if (recipes.length > 0) {
        const scoredRecipes = recipes
          .filter((recipe) => {
            if (allergenSet.size === 0) return true;
            return !recipe.ingredients.some((ri) => allergenSet.has(ri.ingredient.id));
          })
          .map((recipe) => {
            const recipeIngredients = recipe.ingredients.map((ri) => ({
              id: ri.ingredient.id,
              name_en: normalizeStr(ri.ingredient.name_en),
              name_bn: normalizeStr(ri.ingredient.name_bn),
            }));

            const totalIngredients = recipeIngredients.length || 1;
            const matchedIngredientIds = new Set<number>();

            for (const recipeIng of recipeIngredients) {
              const isMatched = userIngredients.some(
                (userIng) =>
                  itemMatches(recipeIng.name_en, userIng) ||
                  itemMatches(recipeIng.name_bn, userIng)
              );
              if (isMatched) {
                matchedIngredientIds.add(recipeIng.id);
              }
            }

            const matchedCount = matchedIngredientIds.size;
            const matchPercent = Math.min(1, matchedCount / totalIngredients);
            const missingCount = Math.max(0, totalIngredients - matchedCount);

            return {
              recipe: {
                id: recipe.id,
                slug: recipe.slug,
                title_en: recipe.title_en,
                title_bn: recipe.title_bn,
                image: recipe.image,
                cuisine: recipe.cuisine,
                category: recipe.category,
                difficulty: recipe.difficulty,
                prep_time: recipe.prep_time,
                cook_time: recipe.cook_time,
                servings: recipe.servings,
                createdAt: recipe.createdAt,
              },
              matchPercent,
              matchedCount,
              totalIngredients,
              missingCount,
            };
          })
          .filter((r) => r.matchPercent > 0)
          .sort((a, b) => {
            if ((a.matchPercent === 1) !== (b.matchPercent === 1))
              return a.matchPercent === 1 ? -1 : 1;
            if (b.matchPercent !== a.matchPercent)
              return b.matchPercent - a.matchPercent;
            return a.missingCount - b.missingCount;
          });

        const total = scoredRecipes.length;
        const start = (safePage - 1) * cappedLimit;
        const paginated = scoredRecipes.slice(start, start + cappedLimit);

        return NextResponse.json({
          recipes: paginated,
          total,
          page: safePage,
          limit: cappedLimit,
          searchedIngredients: ingredients,
        });
      }
    } catch (dbErr) {
      console.warn("DB search-by-ingredients failed, using seed matcher:", dbErr);
    }

    // Seed Matcher Fallback
    const matches = matchRecipesByPantry(ingredients, SEED_RECIPES);
    const total = matches.length;
    const start = (safePage - 1) * cappedLimit;
    const scoredRecipes = matches.slice(start, start + cappedLimit).map((m) => ({
      recipe: {
        id: m.recipe.id,
        slug: m.recipe.slug,
        title_en: m.recipe.title_en,
        title_bn: m.recipe.title_bn,
        image: m.recipe.image,
        cuisine: m.recipe.cuisine,
        category: m.recipe.category,
        difficulty: m.recipe.difficulty,
        prep_time: m.recipe.prep_time,
        cook_time: m.recipe.cook_time,
        servings: m.recipe.servings,
        createdAt: m.recipe.createdAt,
        macros: m.recipe.macros,
        spiceLevel: m.recipe.spiceLevel,
      },
      matchPercent: m.matchPercent,
      matchedCount: m.matchedCount,
      totalIngredients: m.totalIngredients,
      missingCount: m.missingCount,
      missingIngredients: m.missingIngredients.map((i) => i.name.en),
      substitutions: m.missingSubstitutions,
    }));

    return NextResponse.json({
      recipes: scoredRecipes,
      total,
      page: safePage,
      limit: cappedLimit,
      searchedIngredients: ingredients,
    });
  } catch (error) {
    console.error("Error in search-by-ingredients:", error);
    return NextResponse.json(
      { error: "Failed to search recipes by ingredients" },
      { status: 500 }
    );
  }
}
