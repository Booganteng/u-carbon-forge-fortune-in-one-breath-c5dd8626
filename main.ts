// Fortune in One Breath — a single-sentence fortune for a human living in 2026.
// The program writes the fortune to $MAKEFUN_OUTPUT_DIR/entry.txt, where the
// sealed scorer gates it (UTF-8 text, 1 to 80 characters) and the judge
// compares it pairwise against the other entries. After writing, it reads the
// file back and verifies the content is byte-identical to the intended fortune
// and within the 1-80 character limit before printing it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "Close the app, open the window: the life you keep refreshing is already here.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, FORTUNE);

// Read the file back and verify what was actually written.
const written = readFileSync(entryPath, "utf8");
if (written !== FORTUNE) {
  console.error("entry.txt mismatch: written content differs from the fortune");
  process.exit(1);
}
if (written.length < 1 || written.length > 80) {
  console.error(
    `entry.txt length ${written.length} is outside the 1-80 character limit`,
  );
  process.exit(1);
}
console.log(`entry.txt verified (${written.length} chars, exact match)`);
console.log(written);
