import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkAdminAuth, unauthorizedResponse } from "@/lib/adminAuth";

const SEED_INGREDIENTS = [
  { id: 1, name_en: "Egg", name_bn: "ডিম", img: "https://www.themealdb.com/images/ingredients/Egg.png" },
  { id: 2, name_en: "Chicken", name_bn: "চিকেন", img: "https://www.themealdb.com/images/ingredients/Chicken.png" },
  { id: 3, name_en: "Potato", name_bn: "আলু", img: "https://www.themealdb.com/images/ingredients/Potatoes.png" },
  { id: 4, name_en: "Rice", name_bn: "চাল", img: "https://www.themealdb.com/images/ingredients/Rice.png" },
  { id: 5, name_en: "Lentils", name_bn: "ডাল", img: "https://www.themealdb.com/images/ingredients/Lentils.png" },
  { id: 6, name_en: "Onion", name_bn: "পেঁয়াজ", img: "https://www.themealdb.com/images/ingredients/Onion.png" },
  { id: 7, name_en: "Garlic", name_bn: "রসুন", img: "https://www.themealdb.com/images/ingredients/Garlic.png" },
  { id: 8, name_en: "Ginger", name_bn: "আদা", img: "https://www.themealdb.com/images/ingredients/Ginger.png" },
  { id: 9, name_en: "Tomato", name_bn: "টমেটো", img: "https://www.themealdb.com/images/ingredients/Tomato.png" },
  { id: 10, name_en: "Fish", name_bn: "মাছ", img: "https://www.themealdb.com/images/ingredients/Salmon.png" },
  { id: 11, name_en: "Mustard Oil", name_bn: "সরিষার তেল", img: "https://www.themealdb.com/images/ingredients/Mustard.png" },
  { id: 12, name_en: "Paneer", name_bn: "পনির", img: "https://www.themealdb.com/images/ingredients/Cheese.png" },
  { id: 13, name_en: "Pasta", name_bn: "পাস্তা", img: "https://www.themealdb.com/images/ingredients/Penne.png" },
  { id: 14, name_en: "Spinach", name_bn: "পালং শাক", img: "https://www.themealdb.com/images/ingredients/Spinach.png" },
  { id: 15, name_en: "Beef", name_bn: "গরুর মাংস", img: "https://www.themealdb.com/images/ingredients/Beef.png" },
  { id: 16, name_en: "Mushroom", name_bn: "মাশরুম", img: "https://www.themealdb.com/images/ingredients/Mushrooms.png" },
  { id: 17, name_en: "Green Chili", name_bn: "কাঁচা মরিচ", img: "https://www.themealdb.com/images/ingredients/Chili.png" },
  { id: 18, name_en: "Butter", name_bn: "মাখন", img: "https://www.themealdb.com/images/ingredients/Butter.png" },
  { id: 19, name_en: "Cheese", name_bn: "চিজ", img: "https://www.themealdb.com/images/ingredients/Cheddar%20Cheese.png" },
  { id: 20, name_en: "Lemon", name_bn: "লেবু", img: "https://www.themealdb.com/images/ingredients/Lemon.png" },
  { id: 21, name_en: "Broccoli", name_bn: "ব্রকলি", img: "https://www.themealdb.com/images/ingredients/Broccoli.png" },
  { id: 22, name_en: "Chickpeas", name_bn: "ছোলা", img: "https://www.themealdb.com/images/ingredients/Chickpeas.png" },
  { id: 23, name_en: "Soy Sauce", name_bn: "সয়া সস", img: "https://www.themealdb.com/images/ingredients/Soy%20Sauce.png" },
  { id: 24, name_en: "Ghee", name_bn: "ঘি", img: "https://www.themealdb.com/images/ingredients/Butter.png" },
  { id: 25, name_en: "Coriander", name_bn: "ধনেপাতা", img: "https://www.themealdb.com/images/ingredients/Coriander.png" },
  { id: 26, name_en: "Turmeric", name_bn: "হলুদ", img: "https://www.themealdb.com/images/ingredients/Turmeric.png" },
  { id: 27, name_en: "Cumin", name_bn: "জিরা", img: "https://www.themealdb.com/images/ingredients/Cumin.png" },
];

// GET /api/ingredients - Search ingredients
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "50");
    const skip = (page - 1) * limit;

    try {
      const where = search
        ? {
            OR: [
              { name_en: { contains: search, mode: "insensitive" as const } },
              { name_bn: { contains: search } },
            ],
          }
        : {};

      const [ingredients, total] = await Promise.all([
        prisma.ingredient.findMany({
          where,
          skip,
          take: limit,
          orderBy: { name_en: "asc" },
          select: {
            id: true,
            name_en: true,
            name_bn: true,
            img: true,
          },
        }),
        prisma.ingredient.count({ where }),
      ]);

      if (ingredients.length > 0) {
        return NextResponse.json({
          ingredients,
          pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
          },
        });
      }
    } catch (dbErr) {
      console.warn("Prisma DB error in /api/ingredients, using seed fallback:", dbErr);
    }

    // Seed Fallback
    let filtered = SEED_INGREDIENTS;
    if (search) {
      const q = search.toLowerCase().trim();
      filtered = SEED_INGREDIENTS.filter(
        (i) => i.name_en.toLowerCase().includes(q) || i.name_bn.includes(q)
      );
    }

    return NextResponse.json({
      ingredients: filtered.slice(skip, skip + limit),
      pagination: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit) || 1,
      },
    });
  } catch (error) {
    return NextResponse.json({
      ingredients: SEED_INGREDIENTS,
      pagination: { page: 1, limit: 50, total: SEED_INGREDIENTS.length, totalPages: 1 },
    });
  }
}

// POST /api/ingredients - Minimal create or lookup
export async function POST(request: NextRequest) {
  if (!(await checkAdminAuth(request))) return unauthorizedResponse();
  try {
    const body = await request.json();
    const rawName = String(body.name || body.name_en || body.name_bn || "").trim();

    if (!rawName) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    try {
      const existing = await prisma.ingredient.findFirst({
        where: {
          OR: [
            { name_en: { equals: rawName, mode: "insensitive" } },
            { name_bn: { equals: rawName } },
          ],
        },
      });
      if (existing) return NextResponse.json({ ingredient: existing });

      const created = await prisma.ingredient.create({
        data: {
          name_en: rawName,
          name_bn: body.name_bn || rawName,
          img: body.img || "https://www.themealdb.com/images/ingredients/Lime.png",
          phonetic: [rawName.toLowerCase()],
        },
      });
      return NextResponse.json({ ingredient: created }, { status: 201 });
    } catch (err) {
      return NextResponse.json({
        ingredient: {
          id: Date.now(),
          name_en: rawName,
          name_bn: rawName,
          img: "https://www.themealdb.com/images/ingredients/Lime.png",
        },
      });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
