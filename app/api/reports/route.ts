import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkAdminAuth, unauthorizedResponse } from "@/lib/adminAuth";
import { getClientIp, rateLimit, tooManyRequests } from "@/lib/rateLimit";
import { ReportSchema, validateBody } from "@/lib/validation/schemas";

// GET /api/reports - list reports (admin)
export async function GET(request: NextRequest) {
  if (!(await checkAdminAuth(request))) return unauthorizedResponse();
  try {
    const reports = await prisma.recipeReport.findMany({
      take: 50,
      orderBy: { createdAt: "desc" },
      include: { recipe: { select: { id: true, slug: true, title_en: true, title_bn: true } } },
    });
    return NextResponse.json({ reports });
  } catch (err) {
    console.error("Failed to fetch reports:", err);
    return NextResponse.json({ error: "Failed to fetch reports" }, { status: 500 });
  }
}

// POST /api/reports - create a new report
export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rl = rateLimit(`report:${ip}`, 10, 60_000);
  if (!rl.ok) return tooManyRequests(rl.retryAfterSec);

  try {
    const rawBody = await request.json().catch(() => null);
    const validation = validateBody(ReportSchema, rawBody);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.errors[0] || "Invalid report payload" },
        { status: 400 }
      );
    }

    const { recipeId, reporterName, reporterEmail, reason, details } = validation.data;

    const created = await prisma.recipeReport.create({
      data: {
        recipe_id: recipeId,
        reporter_name: reporterName || null,
        reporter_email: reporterEmail || null,
        reason,
        details: details || null,
      },
    });

    return NextResponse.json({ success: true, report: created }, { status: 201 });
  } catch (err) {
    console.error("Failed to create report:", err);
    return NextResponse.json({ error: "Failed to create report" }, { status: 500 });
  }
}

// DELETE /api/reports - bulk delete reports (admin)
export async function DELETE(request: NextRequest) {
  if (!(await checkAdminAuth(request))) return unauthorizedResponse();
  try {
    const body = await request.json().catch(() => null);
    const ids = (body as { ids?: unknown } | null)?.ids;
    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({ error: "Invalid IDs" }, { status: 400 });
    }

    const validIds = ids
      .map((id) => Number(id))
      .filter((n) => Number.isInteger(n) && n > 0);
    if (validIds.length === 0) {
      return NextResponse.json({ error: "Invalid IDs" }, { status: 400 });
    }

    await prisma.recipeReport.deleteMany({
      where: { id: { in: validIds } },
    });

    return NextResponse.json({ success: true, message: "Reports deleted" });
  } catch (err) {
    console.error("Failed to delete reports:", err);
    return NextResponse.json({ error: "Failed to delete reports" }, { status: 500 });
  }
}
