import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { matchRecipesByPantry, SEED_RECIPES } from "@/data/recipesData";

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
// Body: { ingredients: string[] }
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ingredients } = body;

    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return NextResponse.json(
        { error: "Please provide at least one ingredient" },
        { status: 400 }
      );
    }

    try {
      const userIngredients = ingredients.map(normalizeStr).filter(Boolean);

      const recipes = await prisma.recipe.findMany({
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
          .map((recipe) => {
            const recipeIngredients = recipe.ingredients.map((ri) => ({
              name_en: normalizeStr(ri.ingredient.name_en),
              name_bn: normalizeStr(ri.ingredient.name_bn),
            }));

            const totalIngredients = recipeIngredients.length || 1;
            let matchedCount = 0;

            for (const userIng of userIngredients) {
              for (const recipeIng of recipeIngredients) {
                if (
                  itemMatches(recipeIng.name_en, userIng) ||
                  itemMatches(recipeIng.name_bn, userIng)
                ) {
                  matchedCount++;
                  break;
                }
              }
            }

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

        return NextResponse.json({
          recipes: scoredRecipes,
          total: scoredRecipes.length,
          searchedIngredients: ingredients,
        });
      }
    } catch (dbErr) {
      console.warn("DB search-by-ingredients failed, using seed matcher:", dbErr);
    }

    // High quality Seed Matcher Fallback
    const matches = matchRecipesByPantry(ingredients, SEED_RECIPES);
    const scoredRecipes = matches.map((m) => ({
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
      total: scoredRecipes.length,
      searchedIngredients: ingredients,
    });
  } catch (error) {
    console.error("Error in search-by-ingredients:", error);
    return NextResponse.json({
      recipes: [],
      total: 0,
      searchedIngredients: [],
    });
  }
}
