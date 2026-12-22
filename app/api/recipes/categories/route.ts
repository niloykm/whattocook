import { NextResponse } from "next/server";
import { getSeedCategories } from "@/data/recipesData";

export async function GET() {
  const categories = getSeedCategories();
  return NextResponse.json({ categories, foodCategories: [] });
}
