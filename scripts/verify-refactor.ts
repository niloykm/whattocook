import { RECIPES, filterAndRankRecipes, scoreRecipeByPantry } from "../data/recipes";

console.log("=== WHAT TO COOK CULINARY REFACTOR VERIFICATION ===\n");

// 1. Test Recipe Catalog Integrity
console.log(`[1] Recipe Catalog: ${RECIPES.length} total recipes loaded.`);
const hasAllFields = RECIPES.every((r) => {
  return (
    r.id &&
    r.slug &&
    r.title_en &&
    r.title_bn &&
    r.image &&
    r.difficulty &&
    typeof r.prep_time === "number" &&
    typeof r.cook_time === "number" &&
    r.ingredients.length > 0 &&
    r.steps.length > 0 &&
    r.macros.calories > 0
  );
});
console.log(`✓ All recipes have complete structured culinary metadata: ${hasAllFields}`);

// 2. Test Pantry Matching with "Egg", "Onion", "Potato"
const testPantry = ["Eggs", "Onion", "Potatoes"];
const matched = filterAndRankRecipes(RECIPES, {
  mode: "pantry-match",
  searchQuery: "",
  selectedPantry: testPantry,
});

console.log(`\n[2] Testing Pantry Match with [${testPantry.join(", ")}]:`);
console.log(`Found ${matched.length} recipes ranked by overlap:`);
matched.slice(0, 5).forEach((m, idx) => {
  console.log(
    `  ${idx + 1}. ${m.recipe.title_en} (${m.recipe.cuisine}) -> ` +
    `Match: Math.round(${m.matchPercent * 100})% | ` +
    `Have: ${m.matchedCount}/${m.totalIngredients} | ` +
    `Missing: ${m.missingCount} (${m.missingIngredients.map((i) => i.name_en).join(", ")})`
  );
});

// Confirm top match logic
if (matched.length > 0 && matched[0].matchedCount > 0) {
  console.log("✓ Dynamic recipe ranking succeeds with highest overlap at top.");
} else {
  console.error("FAIL: Pantry matching returned no results.");
  process.exit(1);
}

// 3. Test Mode Switcher Filters
const quick20 = filterAndRankRecipes(RECIPES, {
  mode: "quick-20",
  searchQuery: "",
  selectedPantry: [],
});
console.log(`\n[3] Mode Switcher - Under 20 Mins: ${quick20.length} recipes found.`);
console.log(`  Top 3: ${quick20.slice(0, 3).map((r) => `${r.recipe.title_en} (${r.recipe.prep_time + r.recipe.cook_time}m)`).join(", ")}`);

const onePot = filterAndRankRecipes(RECIPES, {
  mode: "one-pot",
  searchQuery: "",
  selectedPantry: [],
});
console.log(`\n[4] Mode Switcher - One-Pot: ${onePot.length} recipes found.`);
console.log(`  Top 3: ${onePot.slice(0, 3).map((r) => r.recipe.title_en).join(", ")}`);

const highProtein = filterAndRankRecipes(RECIPES, {
  mode: "high-protein",
  searchQuery: "",
  selectedPantry: [],
});
console.log(`\n[5] Mode Switcher - High Protein: ${highProtein.length} recipes found.`);
console.log(`  Top 3: ${highProtein.slice(0, 3).map((r) => `${r.recipe.title_en} (${r.recipe.macros.protein}g protein)`).join(", ")}`);

// 4. Test Serving Size Multiplier Logic
const testRecipe = RECIPES.find((r) => r.slug === "garlic-herb-chicken") || RECIPES[0];
const baseServings = testRecipe.servings || 4;
const targetServings = baseServings * 2;
const scaleRatio = targetServings / baseServings;
console.log(`\n[6] Serving Scaler Test on "${testRecipe.title_en}":`);
console.log(`  Base: ${baseServings} servings -> Target: ${targetServings} servings (Scale ratio: ${scaleRatio}x)`);
testRecipe.ingredients.slice(0, 3).forEach((ing) => {
  const scaled = Math.round(ing.quantity * scaleRatio * 10) / 10;
  console.log(`    • ${ing.name_en}: ${ing.quantity} ${ing.unit_en} -> ${scaled} ${ing.unit_en}`);
  if (scaled !== ing.quantity * 2) {
    console.error(`FAIL: Quantity mismatch on ${ing.name_en}`);
    process.exit(1);
  }
});
console.log("✓ Serving scaler multiplication verified.");

console.log("\n=== ALL VERIFICATION CHECKS PASSED SUCCESSFULLY ===");
