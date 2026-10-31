import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSeedCategories } from "@/data/recipesData";

export async function GET() {
  try {
    const [categories, foodCategories] = await Promise.all([
      prisma.recipe.groupBy({
        by: ["category"],
        _count: { _all: true },
      }),
      prisma.recipe.groupBy({
        by: ["foodCategory"],
        _count: { _all: true },
      }),
    ]);

    const catOut = categories
      .filter((c) => c.category && String(c.category).trim() !== "")
      .map((c) => ({ name: c.category, count: c._count._all }))
      .sort((a, b) => b.count - a.count);

    const foodCatOut = foodCategories
      .filter((c) => c.foodCategory && String(c.foodCategory).trim() !== "")
      .map((c) => ({ name: c.foodCategory, count: c._count._all }))
      .sort((a, b) => b.count - a.count);

    if (catOut.length === 0 && foodCatOut.length === 0) {
      const fallback = getSeedCategories();
      return NextResponse.json({ categories: fallback, foodCategories: [] });
    }

    return NextResponse.json({ categories: catOut, foodCategories: foodCatOut });
  } catch (error) {
    const fallback = getSeedCategories();
    return NextResponse.json({ categories: fallback, foodCategories: [] });
  }
}
