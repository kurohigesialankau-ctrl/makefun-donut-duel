// Donut Duel: Recipes Go Head to Head
// Writes one complete donut recipe — exact amounts, a step-by-step
// method with times and temperatures, and a glaze — to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no model calls.
// Revision: validate the recipe before writing it — 1 to 1000 characters,
// non-blank — so a bad edit fails loudly here instead of failing the gate.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Brown-Butter Glazed Ring Donuts (makes 12). Dough: 500 g bread flour, 60 g caster sugar, 10 g instant yeast, 8 g fine salt, 2 large eggs, 240 ml warm milk (38 C), 60 g soft unsalted butter, 1 tsp vanilla extract. Mix flour, sugar, yeast and salt; add eggs, milk and vanilla and knead 8 minutes until smooth, then knead in the butter. Cover and prove 60 minutes until doubled. Roll to 1.5 cm thick, cut 12 rings with an 8 cm cutter and prove 30 minutes on floured trays. Fry in 5 cm of oil at 175 C for 60 to 75 seconds a side until deep golden and cooked through; drain on a rack. Glaze: melt 30 g butter until nutty and amber, then whisk with 120 g icing sugar, 2 tbsp milk and a pinch of salt until smooth. Dip the warm donuts, let set 10 minutes, and serve the same day.";

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe must be 1-1000 characters, got ${RECIPE.length}`);
}
if (RECIPE !== RECIPE.trim()) {
  throw new Error("recipe must not have leading or trailing whitespace");
}
// A complete entry needs all three parts the judge weighs: exact amounts,
// a method with times and temperatures, and a glaze. Fail loudly if an
// edit ever drops one of them.
for (const part of ["175 C", "minutes", "Glaze:"]) {
  if (!RECIPE.includes(part)) {
    throw new Error(`recipe is missing required part: ${part}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(RECIPE);
