import supabase from "@/lib/supabaseClient";

/** Returns the current Supabase access token (browser), or null if signed out. */
export async function getAccessToken(): Promise<string | null> {
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token ?? null;
  } catch (err) {
    console.warn("[clientAuth] failed to read session", err);
    return null;
  }
}
