import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkAdminAuth, unauthorizedResponse } from "@/lib/adminAuth";
import { getCatalogIngredientsList } from "@/data/recipesData";

// GET /api/ingredients - Search ingredients with resilient catalog fallback
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "60", 10) || 60));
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
          select: { id: true, name_en: true, name_bn: true, img: true },
        }),
        prisma.ingredient.count({ where }),
      ]);

      if (ingredients.length > 0) {
        return NextResponse.json({
          ingredients,
          pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
        });
      }
    } catch {
      // Prisma unavailable — fall through to verified catalog ingredients
    }

    const catalogList = getCatalogIngredientsList();
    let filtered = catalogList;
    if (search) {
      const q = search.toLowerCase().trim();
      filtered = catalogList.filter(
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
  } catch {
    const fallback = getCatalogIngredientsList();
    return NextResponse.json({
      ingredients: fallback.slice(0, 60),
      pagination: { page: 1, limit: 60, total: fallback.length, totalPages: 1 },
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
        img: body.img || "/images/placeholder-ingredient.svg",
        phonetic: [rawName.toLowerCase()],
      },
    });
    return NextResponse.json({ ingredient: created }, { status: 201 });
  } catch (error) {
    console.error("Error creating ingredient:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
