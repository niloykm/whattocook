"use server";

import prisma from "@/lib/prisma";
import { getUserIdFromAccessToken } from "@/lib/userAuth";

async function ownsProgress(
  accessToken: string | null,
  cookingProgressId: number
): Promise<boolean> {
  const userId = await getUserIdFromAccessToken(accessToken);
  if (!userId) return false;
  const row = await prisma.cookingProgress.findFirst({
    where: { id: cookingProgressId, userId },
    select: { id: true },
  });
  return !!row;
}

export async function getUserFavorites(accessToken: string | null) {
  try {
    const userId = await getUserIdFromAccessToken(accessToken);
    if (!userId) return [];
    const favs = await prisma.favorite.findMany({
      where: { userId },
      select: { recipeId: true },
    });
    return favs.map((f) => f.recipeId);
  } catch (e) {
    return [];
  }
}

export async function getFavoriteRecipes(accessToken: string | null) {
  try {
    const userId = await getUserIdFromAccessToken(accessToken);
    if (!userId) return [];
    const favs = await prisma.favorite.findMany({
      where: { userId },
      include: {
        recipe: {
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
          },
        },
      },
    });
    return favs.map((f) => f.recipe);
  } catch (e) {
    return [];
  }
}

export async function toggleFavorite(accessToken: string | null, recipeId: number) {
  try {
    const userId = await getUserIdFromAccessToken(accessToken);
    if (!userId) return { success: false, error: "Unauthorized" };
    const existing = await prisma.favorite.findUnique({
      where: { userId_recipeId: { userId, recipeId } },
    });

    if (existing) {
      await prisma.favorite.delete({
        where: { id: existing.id },
      });
      return { success: true, action: "removed" };
    } else {
      await prisma.favorite.create({
        data: { userId, recipeId },
      });
      return { success: true, action: "added" };
    }
  } catch (error) {
    console.error("Toggle favorite error:", error);
    return { success: false, error: "Failed to toggle favorite" };
  }
}

export async function getUserWishlist(accessToken: string | null) {
  try {
    const userId = await getUserIdFromAccessToken(accessToken);
    if (!userId) return [];
    return await prisma.wishlistIngredient.findMany({
      where: { userId },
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
    });
  } catch (e) {
    return [];
  }
}

export async function toggleWishlistIngredient(params: {
  accessToken: string | null;
  ingredientId?: number;
  name_en: string;
  name_bn?: string;
}) {
  const { accessToken, ingredientId, name_en, name_bn } = params;
  try {
    const userId = await getUserIdFromAccessToken(accessToken);
    if (!userId) return { success: false, error: "Unauthorized" };
    // If we have ingredientId, try to find by that, else by name
    const existing = await prisma.wishlistIngredient.findFirst({
      where: {
        userId,
        OR: [ingredientId ? { ingredientId } : {}, { name_en }],
      },
    });

    if (existing) {
      await prisma.wishlistIngredient.delete({
        where: { id: existing.id },
      });
      return { success: true, action: "removed" };
    } else {
      await prisma.wishlistIngredient.create({
        data: { userId, ingredientId, name_en, name_bn },
      });
      return { success: true, action: "added" };
    }
  } catch (error) {
    console.error("Toggle wishlist error:", error);
    return { success: false, error: "Failed to toggle wishlist" };
  }
}

export async function getActiveCookingProgress(accessToken: string | null) {
  try {
    const userId = await getUserIdFromAccessToken(accessToken);
    if (!userId) return [];
    return await prisma.cookingProgress.findMany({
      where: { userId, status: "in_progress" },
      include: {
        recipe: {
          include: {
            steps: { orderBy: { step_number: "asc" } },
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
          },
        },
        stepProgress: true,
        ingredientProgress: true,
      },
    });
  } catch (e) {
    return [];
  }
}

export async function startCooking(accessToken: string | null, recipeId: number) {
  try {
    const userId = await getUserIdFromAccessToken(accessToken);
    if (!userId) return null;
    const existing = await prisma.cookingProgress.findUnique({
      where: { userId_recipeId: { userId, recipeId } },
    });

    if (existing) {
      // If already completed, restart it? or just return.
      // Let's reopening if completed.
      if (existing.status === "completed") {
        return await prisma.cookingProgress.update({
          where: { id: existing.id },
          data: { status: "in_progress", completedAt: null },
        });
      }
      return existing;
    }

    const newProgress = await prisma.cookingProgress.create({
      data: { userId, recipeId, status: "in_progress" },
    });

    return newProgress;
  } catch (error) {
    console.error("Start cooking error:", error);
    return null;
  }
}

export async function updateStepProgress(
  accessToken: string | null,
  cookingProgressId: number,
  stepNumber: number,
  isCompleted: boolean
) {
  try {
    if (!(await ownsProgress(accessToken, cookingProgressId))) return null;
    return await prisma.cookingStepProgress.upsert({
      where: {
        cookingProgressId_stepNumber: { cookingProgressId, stepNumber },
      },
      update: { isCompleted },
      create: { cookingProgressId, stepNumber, isCompleted },
    });
  } catch (error) {
    console.error("Update step error:", error);
    return null;
  }
}
export async function updateIngredientProgress(
  accessToken: string | null,
  cookingProgressId: number,
  ingredientId: number,
  isHave: boolean
) {
  try {
    if (!(await ownsProgress(accessToken, cookingProgressId))) return null;
    return await prisma.cookingIngredientProgress.upsert({
      where: {
        cookingProgressId_ingredientId: { cookingProgressId, ingredientId },
      },
      update: { isHave },
      create: { cookingProgressId, ingredientId, isHave },
    });
  } catch (error) {
    console.error("Update ingredient error:", error);
    return null;
  }
}
export async function finishCooking(accessToken: string | null, cookingProgressId: number) {
  try {
    if (!(await ownsProgress(accessToken, cookingProgressId))) return null;
    return await prisma.cookingProgress.update({
      where: { id: cookingProgressId },
      data: { status: "completed", completedAt: new Date() },
    });
  } catch (error) {
    return null;
  }
}

export async function deleteCookingProgress(accessToken: string | null, cookingProgressId: number) {
  try {
    if (!(await ownsProgress(accessToken, cookingProgressId))) return { success: false };
    await prisma.cookingProgress.delete({
      where: { id: cookingProgressId },
    });
    return { success: true };
  } catch (error) {
    return { success: false };
  }
}
