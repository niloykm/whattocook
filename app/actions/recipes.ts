"use server";

import prisma from "@/lib/prisma";
import {
  RECIPES,
  getSeedRecipeBySlug,
  getSeedCategories,
  normalizeIngredient,
} from "@/data/recipesData";

const hasLegacyYoutubeThumb = (url?: string | null) =>
  Boolean(url && /ytimg\.com|youtube\.com|youtu\.be/i.test(url));

export async function getRecipeCategories() {
  try {
    const categories = await prisma.recipe.groupBy({
      by: ["category"],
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

    // Only use DB categories if they cover at least our verified catalog size
    const dbTotal = catOut.reduce((sum, c) => sum + c.count, 0);
    if (catOut.length === 0 || dbTotal < RECIPES.length) {
      return { categories: getSeedCategories(), foodCategories: [] };
    }

    return { categories: catOut, foodCategories: [] };
  } catch {
    return { categories: getSeedCategories(), foodCategories: [] };
  }
}

export async function getTotalRecipeCount() {
  try {
    const count = await prisma.recipe.count();
    return Math.max(count, RECIPES.length);
  } catch {
    return RECIPES.length;
  }
}

function mapCatalogRecipeToApiRecipe(seed: (typeof RECIPES)[0]) {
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
        img: "/images/placeholder-ingredient.svg",
      },
    })),
    steps: seed.steps.map((st) => ({
      step_number: st.step_number,
      instruction_en: st.instruction.en,
      instruction_bn: st.instruction.bn,
      timerMinutes: st.timerMinutes,
      tip: st.tip,
      timestamp: null,
    })),
    substitutions: seed.substitutions || [],
  };
}

export async function getRecipes(params: {
  search?: string;
  category?: string;
  foodCategory?: string;
  cuisine?: string;
  dietary?: string;
  maxTime?: number;
  sort?: "featured" | "quickest" | "protein" | "az";
  limit?: number;
  page?: number;
}) {
  const { search, category, foodCategory, cuisine, dietary, maxTime, sort = "featured" } = params;
  const limit = Math.min(60, Math.max(1, params.limit || 12));
  const page = Math.max(1, params.page || 1);
  const skip = (page - 1) * limit;

  // Serve directly from verified single-source-of-truth catalog so counts,
  // curated ordering, and free-license imagery stay 100% consistent.
  let filtered = [...RECIPES];

  if (search && search.trim()) {
    const term = normalizeIngredient(search);
    filtered = filtered.filter(
      (r) =>
        normalizeIngredient(r.title_en).includes(term) ||
        normalizeIngredient(r.title_bn).includes(term) ||
        normalizeIngredient(r.cuisine).includes(term) ||
        normalizeIngredient(r.category).includes(term) ||
        normalizeIngredient(r.foodCategory).includes(term) ||
        r.tags.some((t) => normalizeIngredient(t).includes(term)) ||
        r.ingredients.some(
          (ing) =>
            normalizeIngredient(ing.name_en).includes(term) ||
            normalizeIngredient(ing.name_bn).includes(term) ||
            normalizeIngredient(ing.name.en).includes(term)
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

  if (dietary) {
    const d = dietary.trim();
    filtered = filtered.filter((r) =>
      d === "High Protein" ? r.macros.protein >= 22 || r.tags.includes(d) : r.tags.includes(d)
    );
  }

  if (maxTime && maxTime > 0) {
    filtered = filtered.filter((r) => (r.prep_time || 0) + (r.cook_time || 0) <= maxTime);
  }

  if (sort === "quickest") {
    filtered.sort(
      (a, b) => (a.prep_time || 0) + (a.cook_time || 0) - ((b.prep_time || 0) + (b.cook_time || 0))
    );
  } else if (sort === "protein") {
    filtered.sort((a, b) => b.macros.protein - a.macros.protein);
  } else if (sort === "az") {
    filtered.sort((a, b) => a.title_en.localeCompare(b.title_en));
  } else {
    filtered.sort((a, b) => a.id - b.id);
  }

  const total = filtered.length;
  const paginated = filtered.slice(skip, skip + limit);
  const formatted = paginated.map(mapCatalogRecipeToApiRecipe);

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
  // Always prefer our verified curated catalog first
  const seed = getSeedRecipeBySlug(slug);
  if (seed) {
    return mapCatalogRecipeToApiRecipe(seed);
  }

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

    if (recipe && !hasLegacyYoutubeThumb(recipe.image)) {
      return recipe;
    }
  } catch {
    // DB unavailable — return null safely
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
        const duration = `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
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
  } catch {
    return null;
  }
}
