import { NextResponse } from "next/server";
import { RECIPES, normalizeIngredient } from "@/data/recipesData";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");

  if (!q || q.trim().length < 2) {
    return NextResponse.json({ suggestions: [] });
  }

  const term = normalizeIngredient(q);
  const recipeSuggestions = RECIPES.filter(
    (r) =>
      normalizeIngredient(r.title_en).includes(term) ||
      normalizeIngredient(r.title_bn).includes(term) ||
      normalizeIngredient(r.cuisine).includes(term) ||
      normalizeIngredient(r.category).includes(term)
  )
    .slice(0, 6)
    .map((r) => ({
      type: "recipe",
      label: r.title_en,
      label_bn: r.title_bn,
      slug: r.slug,
      cuisine: r.cuisine,
    }));

  return NextResponse.json({ suggestions: recipeSuggestions });
}
