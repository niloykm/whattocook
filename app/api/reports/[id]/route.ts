import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkAdminAuth, unauthorizedResponse } from "@/lib/adminAuth";

function parsePositiveInt(raw: string): number | null {
  const num = Number(raw);
  return Number.isInteger(num) && num > 0 ? num : null;
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await checkAdminAuth(request))) return unauthorizedResponse();

  try {
    const { id: rawId } = await context.params;
    const id = parsePositiveInt(rawId);
    if (!id) {
      return NextResponse.json({ error: "Invalid report ID" }, { status: 400 });
    }

    const report = await prisma.recipeReport.findUnique({
      where: { id },
      include: { recipe: { select: { id: true, slug: true, title_en: true, title_bn: true } } },
    });
    if (!report) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ report });
  } catch (err) {
    console.error("Error fetching report:", err);
    return NextResponse.json({ error: "Failed to fetch report" }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await checkAdminAuth(request))) return unauthorizedResponse();

  try {
    const { id: rawId } = await context.params;
    const id = parsePositiveInt(rawId);
    if (!id) {
      return NextResponse.json({ error: "Invalid report ID" }, { status: 400 });
    }

    const body = await request.json().catch(() => null);
    const status = (body as { status?: unknown } | null)?.status;
    if (typeof status !== "string" || !["open", "reviewed", "closed"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    const updated = await prisma.recipeReport.update({ where: { id }, data: { status } });
    return NextResponse.json({ success: true, report: updated });
  } catch (err: any) {
    if (err?.code === "P2025") {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    console.error("Error updating report:", err);
    return NextResponse.json({ error: "Failed to update report" }, { status: 500 });
  }
}
