// Santal 33 at the Kitchen Table — a beginner's inspired-by perfume recipe.
// Writes one short text entry to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Santal 33 at the Kitchen Table",
  "An inspired-by beginner recipe (not Le Labo's formula). Makes 100.0 g:",
  "",
  "Perfumer's alcohol 78.0 g",
  "Sandalwood oil 8.0 g",
  "Ambrox (ambroxan) 4.0 g",
  "Cedarwood oil 3.0 g",
  "Iris (orris/irone) 2.5 g",
  "Leather accord 2.0 g",
  "Papyrus accord 1.0 g",
  "Cardamom oil 0.8 g",
  "Violet accord 0.7 g",
  "Total: 100.0 g",
  "",
  "You need a kitchen scale (0.1 g), a glass jar, a spoon, and a dark bottle.",
  "1) Weigh the alcohol into the jar; if your ambrox is powder, stir it in first until clear. 2) Add sandalwood, cedar, iris, leather and papyrus; stir gently. 3) Add cardamom and violet last — small accents — stir, bottle and cap it.",
  "Macerate 3-4 weeks in a cool, dark cupboard; shake gently daily for week one, then leave it to cure. The woods soften, the iris turns powdery.",
  "Safety: patch-test first — dab a little on your inner elbow, wait 24 hours, and stop using it if you get redness, itching or irritation. Keep away from flames; for external use only.",
];

const text = lines.join("\n") + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
