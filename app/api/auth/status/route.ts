import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const CACHE_TTL_MS = 5 * 60 * 1000;
let cached: { available: boolean; expiresAt: number } | null = null;

async function probeSupabase(): Promise<boolean> {
  if (process.env.NEXT_PUBLIC_SUPABASE_DISABLED === "true") {
    return false;
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url) return false;

  const base = url.replace(/\/$/, "");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const headers: Record<string, string> = {};
    if (anon) headers.apikey = anon;
    const res = await fetch(`${base}/auth/v1/health`, {
      method: "GET",
      headers,
      signal: controller.signal,
    });
    return res.status !== undefined;
  } catch (err) {
    console.warn("[auth/status] Supabase health probe failed:", err);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export async function GET() {
  const now = Date.now();
  if (cached && cached.expiresAt > now) {
    return NextResponse.json(
      { available: cached.available },
      { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
    );
  }

  const available = await probeSupabase();
  cached = { available, expiresAt: now + CACHE_TTL_MS };
  return NextResponse.json(
    { available },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
  );
}
