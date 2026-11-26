// One funny line for make.fun's "Make the Judge Laugh in One Line" bounty.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when that variable is set, so local runs can point it at a temp dir).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I tried meditation to calm my mind. My mind took it as a challenge and started a podcast.";

// The sealed gate only accepts 1-200 non-whitespace UTF-8 characters,
// so refuse to write anything that would fail it instead of failing it.
if (LINE.trim().length < 1 || LINE.length > 200) {
  throw new Error(`Line is ${LINE.length} characters; must be 1-200.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
