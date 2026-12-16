"use server";

import prisma from "@/lib/prisma";
import {
  SEED_RECIPES,
  getSeedRecipeBySlug,
  getSeedCategories,
  normalizeIngredient,
} from "@/data/recipesData";

export async function getRecipeCategories() {
  try {
    const categories = await prisma.recipe.groupBy({
      by: ["category"],
      _count: { _all: true },
    });

    const foodCategories = await prisma.recipe.groupBy({
      by: ["foodCategory"],
      _count: { _all: true },
    });

    const catOut = categories
      .filter((c) => c.category && String(c.category).trim() !== "")
      .map((c) => ({
        name: c.category!,
        count: c._count._all,
        type: "category" as const,
      }))
      .sort((a, b) => b.count - a.count);

    const foodCatOut = foodCategories
      .filter((c) => c.foodCategory && String(c.foodCategory).trim() !== "")
      .map((c) => ({
        name: c.foodCategory!,
        count: c._count._all,
        type: "foodCategory" as const,
      }))
      .sort((a, b) => b.count - a.count);

    if (catOut.length === 0 && foodCatOut.length === 0) {
      return { categories: getSeedCategories(), foodCategories: [] };
    }

    return { categories: catOut, foodCategories: foodCatOut };
  } catch (error) {
    console.warn("DB unavailable for category stats, using seed categories fallback");
    return { categories: getSeedCategories(), foodCategories: [] };
  }
}

export async function getTotalRecipeCount() {
  try {
    const count = await prisma.recipe.count();
    return Math.max(count, SEED_RECIPES.length);
  } catch (error) {
    return SEED_RECIPES.length;
  }
}

function mapSeedRecipeToApiRecipe(seed: (typeof SEED_RECIPES)[0]) {
  return {
    id: seed.id,
    slug: seed.slug,
    title_en: seed.title_en,
    title_bn: seed.title_bn,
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
    createdAt: seed.createdAt,
    blogContent: null,
    youtube_id: null,
    youtube_url: "",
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
        img: `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=120&q=80`,
      },
    })),
    steps: seed.steps.map((st) => ({
      step_number: st.step_number,
      instruction_en: st.instruction.en,
      instruction_bn: st.instruction.bn,
      timerMinutes: st.timerMinutes,
      timestamp: null,
    })),
    substitutions: seed.substitutions,
  };
}

export async function getRecipes(params: {
  search?: string;
  category?: string;
  foodCategory?: string;
  limit?: number;
  page?: number;
}) {
  const { search, category, foodCategory } = params;
  const limit = Math.min(50, Math.max(1, params.limit || 12));
  const page = Math.max(1, params.page || 1);
  const skip = (page - 1) * limit;

  try {
    const where: any = {};

    if (search) {
      const searchTerm = search.trim();
      where.OR = [
        { title_en: { contains: searchTerm, mode: "insensitive" } },
        { title_bn: { contains: searchTerm } },
        { cuisine: { contains: searchTerm, mode: "insensitive" } },
        { category: { contains: searchTerm, mode: "insensitive" } },
        { foodCategory: { contains: searchTerm, mode: "insensitive" } },
        {
          ingredients: {
            some: {
              ingredient: {
                OR: [
                  { name_en: { contains: searchTerm, mode: "insensitive" } },
                  { name_bn: { contains: searchTerm } },
                ],
              },
            },
          },
        },
      ];
    }

    if (category) where.category = category;
    if (foodCategory) where.foodCategory = foodCategory;

    const [recipes, total] = await Promise.all([
      prisma.recipe.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          slug: true,
          title_en: true,
          title_bn: true,
          image: true,
          cuisine: true,
          category: true,
          foodCategory: true,
          difficulty: true,
          prep_time: true,
          cook_time: true,
          servings: true,
          createdAt: true,
        },
      }),
      prisma.recipe.count({ where }),
    ]);

    if (recipes.length > 0) {
      const recipesWithStringDates = recipes.map((recipe) => ({
        ...recipe,
        createdAt: recipe.createdAt.toISOString(),
      }));

      return {
        recipes: recipesWithStringDates,
        featured: recipesWithStringDates.slice(0, 3),
        categoryStats: getSeedCategories(),
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      };
    }
  } catch (error) {
    console.warn("DB query failed in getRecipes, using fallback seed dataset");
  }

  // Resilient Seed Fallback (Filtering in memory)
  let filtered = [...SEED_RECIPES];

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
      (r) =>
        r.category.toLowerCase() === term ||
        r.foodCategory.toLowerCase() === term
    );
  }

  if (foodCategory) {
    const term = foodCategory.toLowerCase().trim();
    filtered = filtered.filter(
      (r) => r.foodCategory.toLowerCase() === term
    );
  }

  const total = filtered.length;
  const paginated = filtered.slice(skip, skip + limit);
  const formatted = paginated.map(mapSeedRecipeToApiRecipe);

  return {
    recipes: formatted,
    featured: formatted.slice(0, 3),
    categoryStats: getSeedCategories(),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
}

export async function getRecipeBySlug(slug: string) {
  try {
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
                img: true,
              },
            },
          },
        },
        steps: {
          orderBy: {
            step_number: "asc",
          },
        },
        blogContent: true,
      },
    });

    if (recipe) return recipe;
  } catch (error: any) {
    console.warn("DB lookup failed for slug, falling back to seed recipes:", slug);
  }

  // Fallback to Seed Recipes
  const seed = getSeedRecipeBySlug(slug);
  if (seed) {
    return mapSeedRecipeToApiRecipe(seed);
  }

  return null;
}

export async function getYouTubeMetadata(videoId: string) {
  try {
    const response = await fetch(`https://www.youtube.com/watch?v=${videoId}`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      next: { revalidate: 86400 },
    });

    if (!response.ok) return null;

    const html = await response.text();
    const match = html.match(/var ytInitialPlayerResponse = ({.+?});var/);

    if (match && match[1]) {
      const playerResponse = JSON.parse(match[1]);
      const videoDetails = playerResponse.videoDetails;
      const microformat = playerResponse.microformat?.playerMicroformatRenderer;

      if (videoDetails) {
        const seconds = parseInt(videoDetails.lengthSeconds || "0");
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        const duration = `${minutes}:${remainingSeconds
          .toString()
          .padStart(2, "0")}`;
        const views = parseInt(videoDetails.viewCount || "0");
        const viewCount = views.toLocaleString();

        return {
          title: videoDetails.title,
          duration,
          durationSeconds: seconds,
          viewCount,
          views,
          author: videoDetails.author,
          thumbnail: videoDetails.thumbnail?.thumbnails?.slice(-1)[0]?.url,
          publishDate: microformat?.publishDate,
          uploadDate: microformat?.uploadDate,
        };
      }
    }
    return null;
  } catch (error) {
    return null;
  }
}
