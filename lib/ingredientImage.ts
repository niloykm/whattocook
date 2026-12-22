import ingredientImagesData from "@/data/ingredient-images.json";

export interface IngredientImageEntry {
  url: string;
  kind: "cutout" | "photo";
  source: string;
  label: string;
}

interface IngredientImagesManifest {
  version: number;
  generatedAt: string;
  fallbackKey: string;
  byKey: Record<string, IngredientImageEntry>;
  aliases: Record<string, string>;
}

const manifest = ingredientImagesData as unknown as IngredientImagesManifest;

const ALLOWED_HOSTS = new Set([
  "www.themealdb.com",
  "images.unsplash.com",
  "images.pexels.com",
]);

const PREP_WORDS = new Set([
  "chopped", "minced", "diced", "sliced", "fresh", "raw", "pure", "plain",
  "sour", "warm", "cold", "hot", "crushed", "ground", "grated", "shredded",
  "finely", "roughly", "thinly", "thickly", "coarsely", "lightly", "fried",
  "boiled", "cooked", "roasted", "toasted", "dried", "dry", "whole", "boneless",
  "skinless", "steaks", "steak", "chunks", "chunk", "pieces", "piece",
  "cubes", "cubed", "halved", "quartered", "peeled", "seeded", "slit",
  "beaten", "whisked", "melted", "large", "medium", "small", "jumbo",
  "baby", "ripe", "organic", "frozen", "canned", "drained", "rinsed",
  "soaked", "cleaned", "florets", "batons", "wedges", "pureed", "mashed",
  "to", "for", "and", "or", "with", "of", "in", "on", "the", "a", "an",
]);

function normalize(raw: string): string {
  return String(raw || "")
    .toLowerCase()
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[^a-z0-9\s/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function singularize(w: string): string {
  if (w.endsWith("ies") && w.length > 4) return w.slice(0, -3) + "y";
  if (w.endsWith("oes") && w.length > 4) return w.slice(0, -2);
  if (w.endsWith("es") && w.length > 4) return w.slice(0, -2);
  if (w.endsWith("s") && w.length > 3 && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

export function isAllowedIngredientImageUrl(url?: string | null): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && ALLOWED_HOSTS.has(parsed.hostname);
  } catch {
    return false;
  }
}

export function getFallbackIngredientImage(): IngredientImageEntry {
  return (
    manifest.byKey[manifest.fallbackKey] ||
    Object.values(manifest.byKey)[0]
  );
}

export function resolveIngredientImage(name: string): IngredientImageEntry {
  const raw = String(name || "").trim();
  if (!raw) return getFallbackIngredientImage();

  const directNorm = normalize(raw);
  const directKey = manifest.aliases[directNorm];
  if (directKey && manifest.byKey[directKey]) {
    return manifest.byKey[directKey];
  }

  // Strip parenthetical qualifiers & keep them as fallback candidates
  const parens = Array.from(raw.matchAll(/\(([^)]+)\)/g)).map((m) => normalize(m[1]));
  const withoutParens = normalize(raw.replace(/\([^)]*\)/g, " "));
  const candidates = [
    withoutParens,
    ...withoutParens.split(/[&/,]|\bor\b/i).map((s) => normalize(s)),
    ...parens,
  ].filter(Boolean);

  for (const c of candidates) {
    const k = manifest.aliases[c] || manifest.aliases[singularize(c)];
    if (k && manifest.byKey[k]) return manifest.byKey[k];

    const tmdbKey = manifest.byKey[`tmdb:${c}`] ? `tmdb:${c}` : manifest.byKey[`tmdb:${singularize(c)}`] ? `tmdb:${singularize(c)}` : null;
    if (tmdbKey) return manifest.byKey[tmdbKey];

    const regKey = manifest.byKey[`reg:${c}`] ? `reg:${c}` : null;
    if (regKey) return manifest.byKey[regKey];
  }

  // Token-level match (trailing head noun first)
  for (const c of candidates) {
    const tokens = c.split(/[^a-z0-9]+/).filter((t) => t.length >= 2 && !PREP_WORDS.has(t));
    for (let i = tokens.length - 1; i >= 0; i--) {
      const tok = tokens[i];
      const sing = singularize(tok);
      const k =
        manifest.aliases[tok] ||
        manifest.aliases[sing] ||
        (manifest.byKey[`tmdb:${tok}`] ? `tmdb:${tok}` : null) ||
        (manifest.byKey[`tmdb:${sing}`] ? `tmdb:${sing}` : null);
      if (k && manifest.byKey[k]) return manifest.byKey[k];
    }
  }

  return getFallbackIngredientImage();
}
