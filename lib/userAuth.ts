import { createClient } from "@supabase/supabase-js";
import type { NextRequest } from "next/server";

let verifier: ReturnType<typeof createClient> | null = null;

function getVerifier(): ReturnType<typeof createClient> | null {
  if (verifier) return verifier;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon || process.env.NEXT_PUBLIC_SUPABASE_DISABLED === "true") {
    return null;
  }
  verifier = createClient(url, anon, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return verifier;
}

/** Verifies a Supabase access token server-side and returns the user id. */
export async function getUserIdFromAccessToken(
  token?: string | null
): Promise<string | null> {
  if (!token) return null;
  const client = getVerifier();
  if (!client) return null;
  try {
    const result = await Promise.race([
      client.auth.getUser(token),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 4000)),
    ]);
    if (!result || result.error) return null;
    return result.data.user?.id ?? null;
  } catch (err) {
    console.warn("[userAuth] token verification failed", err);
    return null;
  }
}

export async function getUserIdFromRequest(
  req: NextRequest
): Promise<string | null> {
  const header = req.headers.get("authorization");
  if (!header || !header.startsWith("Bearer ")) return null;
  return getUserIdFromAccessToken(header.slice(7));
}
