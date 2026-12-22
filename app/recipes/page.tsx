import React from "react";
import AllRecipesClient from "../../components/AllRecipesClient";
import { getRecipes } from "../actions/recipes";
import { getCatalogFacetStats } from "@/data/recipesData";

export const dynamic = "force-dynamic";

export default async function AllRecipesPage() {
  const facets = getCatalogFacetStats();
  const recipesData = await getRecipes({ limit: 12, page: 1, sort: "featured" });

  const allCategories = facets.categories.map((c) => ({
    name: c.name,
    count: c.count,
    type: "category" as const,
  }));

  return (
    <AllRecipesClient
      initialRecipes={recipesData.recipes}
      initialCategories={allCategories}
      initialTotal={recipesData.pagination.total}
      facets={facets}
    />
  );
}
