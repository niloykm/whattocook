import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import {
  checkAdminAuth,
  getAdminFromRequest,
  unauthorizedResponse,
} from "@/lib/adminAuth";

function parsePositiveInt(raw: string): number | null {
  const num = Number(raw);
  return Number.isInteger(num) && num > 0 ? num : null;
}

// GET /api/recipe-requests/:id - Get a single recipe request (admin only)
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await checkAdminAuth(request))) return unauthorizedResponse();

  try {
    const { id: rawId } = await context.params;
    const id = parsePositiveInt(rawId);
    if (!id) {
      return NextResponse.json({ error: "Invalid request ID" }, { status: 400 });
    }

    const recipeRequest = await prisma.recipeRequest.findUnique({
      where: { id },
    });

    if (!recipeRequest) {
      return NextResponse.json(
        { error: "Recipe request not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(recipeRequest);
  } catch (error) {
    console.error("Error fetching recipe request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PATCH /api/recipe-requests/:id - Update recipe request status (admin only)
export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getAdminFromRequest(request);
  if (!admin) return unauthorizedResponse();

  try {
    const { id: rawId } = await context.params;
    const id = parsePositiveInt(rawId);
    if (!id) {
      return NextResponse.json({ error: "Invalid request ID" }, { status: 400 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }
    const { status, adminNotes } = body as { status?: unknown; adminNotes?: unknown };

    if (
      status !== undefined &&
      (typeof status !== "string" || !["pending", "approved", "rejected"].includes(status))
    ) {
      return NextResponse.json(
        { error: "Invalid status. Must be: pending, approved, or rejected" },
        { status: 400 }
      );
    }

    if (adminNotes !== undefined && typeof adminNotes !== "string") {
      return NextResponse.json({ error: "Invalid adminNotes" }, { status: 400 });
    }

    const updateData: {
      status?: string;
      processedAt?: Date;
      processedBy?: string;
      adminNotes?: string;
    } = {};

    if (typeof status === "string") {
      updateData.status = status;
      updateData.processedAt = new Date();
      updateData.processedBy = admin.username;
    }
    if (typeof adminNotes === "string") {
      updateData.adminNotes = adminNotes.slice(0, 2000);
    }

    const updated = await prisma.recipeRequest.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      success: true,
      message: "Recipe request updated successfully",
      request: updated,
    });
  } catch (error: any) {
    if (error?.code === "P2025") {
      return NextResponse.json({ error: "Recipe request not found" }, { status: 404 });
    }
    console.error("Error updating recipe request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// DELETE /api/recipe-requests/:id - Delete a recipe request (admin only)
export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await checkAdminAuth(request))) return unauthorizedResponse();

  try {
    const { id: rawId } = await context.params;
    const id = parsePositiveInt(rawId);
    if (!id) {
      return NextResponse.json({ error: "Invalid request ID" }, { status: 400 });
    }

    await prisma.recipeRequest.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Recipe request deleted successfully",
    });
  } catch (error: any) {
    if (error?.code === "P2025") {
      return NextResponse.json({ error: "Recipe request not found" }, { status: 404 });
    }
    console.error("Error deleting recipe request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
