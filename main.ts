// Donut Duel: Recipes Go Head to Head
// Entry for make.fun bounty u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.
// Writes one complete donut recipe (at most 1000 characters) to
// /output/entry.txt, with no trailing newline, so the count is exact.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Brown Butter Vanilla Donuts (12)
Dough: 500g bread flour, 60g sugar, 7g instant yeast, 5g salt, 240ml warm milk (40°C), 2 eggs, 60g soft butter, 1 tsp vanilla.
1. Mix flour, sugar, yeast, salt, milk, eggs, vanilla; knead 5 min. Add butter; knead 8 min until smooth and elastic.
2. Cover; rise 60 min at 24-26°C until doubled. Roll 1.5cm thick; cut 8cm rings with 3cm holes. Rest on a floured tray 30 min.
3. Heat 1L neutral oil to 175°C. Fry 3-4 at a time, 60-75 sec per side, until deep golden. Drain 2 min.
Glaze: melt 60g butter until nutty brown; whisk with 200g powdered sugar, 3 tbsp milk, 1 tsp vanilla, pinch of salt. Dip warm donuts; set 10 min. Eat same day.`;

// Gate checked locally with ./test.sh: 668 of 1000 characters.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
