// The Perfect Iced Matcha Latte in Grams — make.fun entry
// Ratio first: 4 g ceremonial matcha to 60 g water makes a concentrate
// strong enough to survive 180 g milk and ice without going pale. The
// sharp tip is temperature — 75 C water, never boiling, or the matcha
// turns bitter and the sweetener has to work overtime to hide it.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const lines = [
  "Iced matcha latte: 4 g ceremonial matcha, 60 g water at 75 C, 12 g honey/syrup, 180 g cold milk, 120 g ice.",
  "1) Sift matcha into a bowl. 2) Add water, whisk fast in a W for 20 seconds to a fine foam. 3) Stir in sweetener while warm.",
  "4) Ice in glass, milk over it, matcha poured slowly over a spoon so it layers green on white. Stir once, drink.",
  "Tip: ratio 1 g matcha : 15 g water : 45 g milk, water at 75 C only — above 80 C matcha scorches bitter, however much syrup you add.",
];
const entry = lines.join("\n");

// Revision note: sweetener at 12 g, not 20 g — the milk and ceremonial
// grade already bring sweetness, and less syrup keeps the green vivid.

// Gate: UTF-8 text of 1 to 500 characters.
if (entry.length < 1 || entry.length > 500) {
  throw new Error("Entry must be within 1-500 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
