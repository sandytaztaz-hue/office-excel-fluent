// Office joke entry: writes exactly one sentence to entry.txt.
// One original office joke, under 200 characters, in a single sentence.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I wrote 'fluent in Excel' on my CV, and now the whole office expects me to fix the printer, the Wi-Fi, and their marriages.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the line byte for byte");
}
console.log(`wrote ${LINE.length}-character entry to ${outPath}`);
