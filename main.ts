import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Santal 33, Kitchen-Table Edition (inspired-by, not the original formula)

A beginner batch of 100.0 g. Weigh on a 0.1 g scale:
- Sandalwood oil 18.0 g
- Iris butter 6.0 g
- Leather accord 5.0 g
- Ambrox 4.0 g
- Cedarwood oil 3.0 g
- Papyrus oil 2.0 g
- Cardamom oil 1.0 g
- Violet leaf absolute 0.6 g
- Perfumer's alcohol 60.4 g
Total: 100.0 g

Method: pour the alcohol into a glass jar and stir in the ambrox until it dissolves. Warm the iris butter gently until soft, then blend in the sandalwood, cedar, papyrus and leather. Add the cardamom and violet last so those bright accents stay lively, and swirl everything together. Bottle it in dark glass, shake once a day for the first week, then let it macerate 3-4 weeks in a cool, dark cupboard; curing makes it smoother and creamier.

Safety: patch-test first - dab a little on the inner elbow, wait 24 hours, and stop at once if redness, itching or irritation appears. Keep away from flames and eyes; external use only.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to ${join(outDir, "entry.txt")}`);
