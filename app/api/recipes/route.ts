import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkAdminAuth, unauthorizedResponse } from "@/lib/adminAuth";
import {
  RECIPES,
  getSeedCategories,
  normalizeIngredient,
} from "@/data/recipesData";

function mapCatalogToApiResponse(seed: (typeof RECIPES)[0]) {
  return {
    id: seed.id,
    slug: seed.slug,
    title_en: seed.title_en,
    title_bn: seed.title_bn,
    description: seed.description,
    image: seed.image,
    cuisine: seed.cuisine,
    category: seed.category,
    foodCategory: seed.foodCategory,
    difficulty: seed.difficulty,
    prep_time: seed.prep_time,
    cook_time: seed.cook_time,
    servings: seed.servings,
    spiceLevel: seed.spiceLevel,
    macros: seed.macros,
    tags: seed.tags,
    createdAt: seed.createdAt,
    ingredients: seed.ingredients.map((ing, idx) => ({
      id: idx + 1,
      ingredient_id: idx + 1,
      quantity: String(ing.quantity),
      unit_en: ing.unit_en,
      unit_bn: ing.unit_bn,
      notes_en: ing.notes?.en || null,
      notes_bn: ing.notes?.bn || null,
      ingredient: {
        id: idx + 1,
        name_en: ing.name.en,
        name_bn: ing.name.bn,
        img: "/images/placeholder-ingredient.svg",
      },
    })),
    steps: seed.steps.map((st) => ({
      step_number: st.step_number,
      instruction_en: st.instruction.en,
      instruction_bn: st.instruction.bn,
      timerMinutes: st.timerMinutes,
      timestamp: null,
    })),
    substitutions: seed.substitutions || [],
  };
}

// GET /api/recipes - Search and get recipes from verified catalog
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const cuisine = searchParams.get("cuisine") || "";
    const category = searchParams.get("category") || "";
    const foodCategory = searchParams.get("foodCategory") || "";
    const difficulty = searchParams.get("difficulty") || "";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "12", 10) || 12));
    const skip = (page - 1) * limit;

    let filtered = [...RECIPES];

    if (search) {
      const term = normalizeIngredient(search);
      filtered = filtered.filter(
        (r) =>
          normalizeIngredient(r.title_en).includes(term) ||
          normalizeIngredient(r.title_bn).includes(term) ||
          normalizeIngredient(r.cuisine).includes(term) ||
          normalizeIngredient(r.category).includes(term) ||
          normalizeIngredient(r.foodCategory).includes(term) ||
          r.ingredients.some(
            (ing) =>
              normalizeIngredient(ing.name_en).includes(term) ||
              normalizeIngredient(ing.name_bn).includes(term)
          )
      );
    }

    if (category) {
      const term = category.toLowerCase().trim();
      filtered = filtered.filter(
        (r) => r.category.toLowerCase() === term || r.foodCategory.toLowerCase() === term
      );
    }

    if (foodCategory) {
      const term = foodCategory.toLowerCase().trim();
      filtered = filtered.filter((r) => r.foodCategory.toLowerCase() === term);
    }

    if (cuisine) {
      const term = cuisine.toLowerCase().trim();
      filtered = filtered.filter((r) => r.cuisine.toLowerCase() === term);
    }

    if (difficulty) {
      const term = difficulty.toLowerCase().trim();
      filtered = filtered.filter((r) => r.difficulty.toLowerCase() === term);
    }

    const total = filtered.length;
    const paginated = filtered.slice(skip, skip + limit);
    const mapped = paginated.map(mapCatalogToApiResponse);

    return NextResponse.json({
      recipes: mapped,
      featured: mapped.slice(0, 3),
      categoryStats: getSeedCategories(),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    });
  } catch (error) {
    console.error("Error in GET /api/recipes:", error);
    return NextResponse.json({
      recipes: RECIPES.slice(0, 12).map(mapCatalogToApiResponse),
      featured: RECIPES.slice(0, 3).map(mapCatalogToApiResponse),
      categoryStats: getSeedCategories(),
      pagination: {
        page: 1,
        limit: 12,
        total: RECIPES.length,
        totalPages: Math.ceil(RECIPES.length / 12),
      },
    });
  }
}

// POST /api/recipes - Create a new recipe
export async function POST(request: NextRequest) {
  if (!(await checkAdminAuth(request))) return unauthorizedResponse();
  try {
    const body = await request.json();
    const { slug, title_en, title_bn } = body;

    if (!slug || (!title_en && !title_bn)) {
      return NextResponse.json(
        { error: "Missing required fields: slug or title" },
        { status: 422 }
      );
    }

    const created = await prisma.recipe.create({
      data: {
        slug,
        title_en: title_en || title_bn,
        title_bn: title_bn || title_en,
        image: body.image || "/recipe-placeholder.svg",
        youtube_url: body.youtube_url || "",
        cuisine: body.cuisine || "Bangladeshi",
        category: body.category || "General",
        foodCategory: body.foodCategory || "Savory",
        difficulty: body.difficulty || "Medium",
        prep_time: Number(body.prep_time) || 15,
        cook_time: Number(body.cook_time) || 20,
        servings: Number(body.servings) || 4,
      },
    });
    return NextResponse.json({ success: true, recipe: created });
  } catch (error) {
    console.error("Error creating recipe:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
