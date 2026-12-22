import type { Recipe } from "../types";

export type MatchedRecipe = {
  recipe: Recipe;
  have: number;
  need: number;
  missing: string[];
  matchPercent: number;
};

function normalizeEN(s: string) {
  const t = s.trim().toLowerCase();
  const noP = t.replace(/[.,;:]+$/g, "");
  return noP.replace(/s$/i, (m, _offs, str) => (str.length > 3 ? "" : m));
}

export function extractYouTubeId(url: string) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1);
    if (u.searchParams.has("v")) return u.searchParams.get("v") || "";
    const parts = u.pathname.split("/").filter(Boolean);
    return parts.length ? parts[parts.length - 1] : "";
  } catch {
    return "";
  }
}

export function youtubeThumbnailFor(videoId: string) {
  if (!videoId) return "";
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

export function matchRecipes(
  userIngredients: string[],
  recipes: Recipe[]
) {
  const pantrySet = new Set(userIngredients.filter(Boolean).map(normalizeEN));

  const results: MatchedRecipe[] = recipes.map((r) => {
    const ingredients = r.ingredients || [];
    const normalized = ingredients.map(normalizeEN);

    const missing: string[] = [];
    let have = 0;

    normalized.forEach((n, idx) => {
      if (pantrySet.has(n)) have += 1;
      else missing.push(ingredients[idx]);
    });

    const need = missing.length;
    const matchPercent =
      ingredients.length === 0
        ? 0
        : Math.round((have / ingredients.length) * 100);

    return { recipe: r, have, need, missing, matchPercent };
  });

  results.sort((a, b) => {
    if (a.matchPercent === b.matchPercent) return a.need - b.need;
    return b.matchPercent - a.matchPercent;
  });

  return results;
}
