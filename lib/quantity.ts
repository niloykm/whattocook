export type ParsedQuantity =
  | { kind: "number"; value: number }
  | { kind: "range"; min: number; max: number }
  | { kind: "text"; raw: string };

const BANGLA_DIGITS = "০১২৩৪৫৬৭৮৯";
const LATIN_DIGITS = "0123456789";

const UNICODE_FRACTIONS: Record<string, string> = {
  "½": "1/2",
  "⅓": "1/3",
  "⅔": "2/3",
  "¼": "1/4",
  "¾": "3/4",
  "⅕": "1/5",
  "⅖": "2/5",
  "⅗": "3/5",
  "⅘": "4/5",
  "⅙": "1/6",
  "⅚": "5/6",
  "⅛": "1/8",
  "⅜": "3/8",
  "⅝": "5/8",
  "⅞": "7/8",
};

const DISCRETE_UNITS = new Set([
  "piece",
  "pieces",
  "pc",
  "pcs",
  "clove",
  "cloves",
  "egg",
  "eggs",
  "whole",
  "medium",
  "large",
  "small",
  "টি",
  "কোয়া",
  "টুকরো",
  "টুকরা",
  "টা",
]);

const COMMON_FRACTIONS: Array<{ decimal: number; label: string }> = [
  { decimal: 0.125, label: "1/8" },
  { decimal: 0.25, label: "1/4" },
  { decimal: 0.333, label: "1/3" },
  { decimal: 0.5, label: "1/2" },
  { decimal: 0.667, label: "2/3" },
  { decimal: 0.75, label: "3/4" },
];

export function normalizeNumerals(input: string): string {
  let out = input
    .trim()
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ");

  for (const [glyph, ascii] of Object.entries(UNICODE_FRACTIONS)) {
    // Handle cases like "1½" -> "1 1/2"
    out = out.replace(new RegExp(`(\\d)${glyph}`, "g"), `$1 ${ascii}`);
    out = out.replace(new RegExp(glyph, "g"), ascii);
  }

  let mapped = "";
  for (const ch of out) {
    const idx = BANGLA_DIGITS.indexOf(ch);
    mapped += idx >= 0 ? LATIN_DIGITS[idx] : ch;
  }
  return mapped;
}

export function toBengaliDigits(value: string | number): string {
  const str = String(value);
  let out = "";
  for (const ch of str) {
    const idx = LATIN_DIGITS.indexOf(ch);
    out += idx >= 0 ? BANGLA_DIGITS[idx] : ch;
  }
  return out;
}

function parseSingleNumericToken(token: string): number | null {
  const trimmed = token.trim();
  if (!trimmed) return null;

  // Mixed number: "1 1/2"
  const mixedMatch = trimmed.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixedMatch) {
    const whole = Number(mixedMatch[1]);
    const num = Number(mixedMatch[2]);
    const den = Number(mixedMatch[3]);
    if (den > 0 && Number.isFinite(whole) && Number.isFinite(num)) {
      return whole + num / den;
    }
    return null;
  }

  // Simple fraction: "1/2"
  const fracMatch = trimmed.match(/^(\d+)\s*\/\s*(\d+)$/);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (den > 0 && Number.isFinite(num)) {
      return num / den;
    }
    return null;
  }

  // Plain decimal / integer: "2", "1.5"
  if (/^\d+(?:\.\d+)?$/.test(trimmed)) {
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
}

export function parseQuantity(raw: string | number): ParsedQuantity {
  if (typeof raw === "number") {
    if (!Number.isFinite(raw) || raw <= 0) {
      return { kind: "text", raw: String(raw ?? "") };
    }
    return { kind: "number", value: raw };
  }

  const rawStr = typeof raw === "string" ? raw.trim() : "";
  if (!rawStr) {
    return { kind: "text", raw: "" };
  }

  const normalized = normalizeNumerals(rawStr);

  // Range: "8-10" or "1/2 - 1"
  const rangeMatch = normalized.match(/^(.+?)\s*-\s*(.+)$/);
  if (rangeMatch) {
    const min = parseSingleNumericToken(rangeMatch[1]);
    const max = parseSingleNumericToken(rangeMatch[2]);
    if (min !== null && max !== null && min > 0 && max >= min) {
      return { kind: "range", min, max };
    }
  }

  const single = parseSingleNumericToken(normalized);
  if (single !== null && single > 0) {
    return { kind: "number", value: single };
  }

  return { kind: "text", raw: rawStr };
}

function isDiscreteUnit(unit?: string): boolean {
  if (!unit) return false;
  const norm = unit.trim().toLowerCase();
  if (DISCRETE_UNITS.has(norm)) return true;
  // Handle compound discrete units like "টি মাঝারি" or "medium pieces"
  const firstWord = norm.split(/\s+/)[0];
  return DISCRETE_UNITS.has(firstWord);
}

function formatNumberNice(value: number, discrete: boolean): string {
  if (!Number.isFinite(value) || value <= 0) return "0";

  let rounded = value;
  if (discrete) {
    // Snap discrete units to nearest 0.5 with a minimum of 1
    rounded = Math.max(1, Math.round(value * 2) / 2);
  } else {
    rounded = Math.round(value * 100) / 100;
  }

  const whole = Math.floor(rounded);
  const frac = rounded - whole;

  // Check common culinary fractions when close
  for (const cf of COMMON_FRACTIONS) {
    if (Math.abs(frac - cf.decimal) < 0.04) {
      return whole > 0 ? `${whole} ${cf.label}` : cf.label;
    }
  }

  // Otherwise round to 1 decimal place cleanly
  const oneDecimal = Math.round(rounded * 10) / 10;
  return Number.isInteger(oneDecimal) ? String(oneDecimal) : String(oneDecimal);
}

export function formatScaledQuantity(
  parsed: ParsedQuantity,
  ratio: number,
  unit?: string,
  locale: "en" | "bn" = "en"
): string {
  const safeRatio = Number.isFinite(ratio) && ratio > 0 ? ratio : 1;

  if (parsed.kind === "text") {
    return parsed.raw;
  }

  const discrete = isDiscreteUnit(unit);
  let out: string;

  if (parsed.kind === "range") {
    const minStr = formatNumberNice(parsed.min * safeRatio, discrete);
    const maxStr = formatNumberNice(parsed.max * safeRatio, discrete);
    out = minStr === maxStr ? minStr : `${minStr}-${maxStr}`;
  } else {
    out = formatNumberNice(parsed.value * safeRatio, discrete);
  }

  return locale === "bn" ? toBengaliDigits(out) : out;
}

export function scaleIngredientQuantity(
  raw: string | number,
  ratio: number,
  unit?: string,
  locale: "en" | "bn" = "en"
): string {
  return formatScaledQuantity(parseQuantity(raw), ratio, unit, locale);
}
