// One funny line for make.fun's "Make the Judge Laugh in One Line" bounty.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when that variable is set, so local runs can point it at a temp dir).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I tried meditation to calm my mind. My mind took it as a challenge and started a podcast.";

// The sealed gate only accepts 1-200 non-whitespace UTF-8 characters,
// so validate the trimmed line itself: a line padded with whitespace
// must not pass by its raw length, and must not be rejected for padding
// that the gate would strip. Refuse anything outside the gate instead
// of writing an entry that would fail it.
const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(
    `Line is ${trimmed.length} non-whitespace characters; must be 1-200.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
