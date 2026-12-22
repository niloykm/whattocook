/**
 * Phonetic normalization utility for Latin culinary transliterations
 * Handles common spelling variations for South Asian ingredient names in English.
 */

export const commonPhoneticVariations: Record<string, string[]> = {
  // Vegetables
  alu: ["alu", "aloo", "aalu", "aaloo"],
  piaz: ["piaz", "piyaz", "peaj", "peyaj", "piyaj"],
  begun: ["begun", "bagun", "baegun", "begoon"],
  morich: ["morich", "morish", "marich", "marish"],
  rosun: ["rosun", "roshun", "rasun", "rashun"],
  ada: ["ada", "aadaa", "adaa"],
  lau: ["lau", "laau", "lao"],
  kumra: ["kumra", "kumro", "kumraa"],
  shak: ["shak", "shaak", "sak", "saak"],
  palak: ["palak", "paalak", "palok"],
  tomato: ["tomato", "tamato", "tameto"],
  kathal: ["kathal", "kathaal", "kaathal"],
  pui: ["pui", "pooi", "poo-ee"],

  // Spices
  haldi: ["haldi", "holdi", "holdee", "haldee"],
  jeera: ["jeera", "jira", "zira", "zeera"],
  dhoniya: ["dhoniya", "dhonea", "dhaniya", "dhania"],
  elach: ["elach", "elaach", "elaichi", "elaychi"],
  dalchini: ["dalchini", "daalchini", "dalcheeni"],
  lalbog: ["lalbog", "labong", "lobongo"],
  tejpata: ["tejpata", "tezpata", "tej-pata"],

  // Proteins
  murgi: ["murgi", "murgee", "moorgi"],
  mach: ["mach", "maach", "maachh"],
  dim: ["dim", "deem"],
  mangsho: ["mangsho", "mangso", "mangsoh"],
  ilish: ["ilish", "eelish"],
  chingri: ["chingri", "chingree", "chingrhi"],

  // Grains & Pulses
  chal: ["chal", "chaal", "chall"],
  dal: ["dal", "daal", "dhal"],
  moong: ["moong", "mung", "moongdal"],
  chola: ["chola", "chhola", "chholaa"],
  masoor: ["masoor", "masur", "mashoor"],

  // Dairy
  dud: ["dud", "dudh", "doodh"],
  doi: ["doi", "dohi", "dahi"],
  panir: ["panir", "paneer", "paner"],
  ghee: ["ghee", "ghi"],

  // Common items
  tel: ["tel", "tail"],
  noon: ["noon", "nun", "lon"],
  chini: ["chini", "cheeni", "chinee"],
  gur: ["gur", "guur"],
};

export function normalizePhonetic(input: string): string {
  const normalized = input.toLowerCase().trim();

  for (const [base, variations] of Object.entries(commonPhoneticVariations)) {
    if (variations.includes(normalized)) {
      return base;
    }
  }

  return normalized;
}

export function generatePhoneticVariations(word: string): string[] {
  const variations = new Set<string>([word.toLowerCase()]);
  const normalized = word.toLowerCase();

  variations.add(normalized.replace(/y$/i, "i"));
  variations.add(normalized.replace(/i$/i, "y"));
  variations.add(normalized.replace(/ee$/i, "i"));
  variations.add(normalized.replace(/oo$/i, "u"));

  variations.add(normalized.replace(/a/g, "aa"));
  variations.add(normalized.replace(/e/g, "ee"));
  variations.add(normalized.replace(/i/g, "ii"));
  variations.add(normalized.replace(/o/g, "oo"));
  variations.add(normalized.replace(/u/g, "uu"));

  variations.add(normalized.replace(/c/g, "k"));
  variations.add(normalized.replace(/k/g, "c"));
  variations.add(normalized.replace(/ph/g, "f"));
  variations.add(normalized.replace(/f/g, "ph"));

  return Array.from(variations);
}

export function createSearchableText(ingredient: {
  name_en: string;
  phonetic?: string | string[];
}): string {
  const parts: string[] = [ingredient.name_en.toLowerCase()];

  if (ingredient.phonetic) {
    const phoneticArray = Array.isArray(ingredient.phonetic)
      ? ingredient.phonetic
      : [ingredient.phonetic];
    parts.push(...phoneticArray.map((p) => p.toLowerCase()));
  } else {
    parts.push(...generatePhoneticVariations(ingredient.name_en));
  }

  return parts.join(" ");
}
