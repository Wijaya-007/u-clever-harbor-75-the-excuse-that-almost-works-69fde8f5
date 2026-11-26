// The Excuse That Almost Works — one line, at most 20 words.
// A gamer texts the boss during GTA 6 launch week. The trick: never mention
// the game at all — a flooded flat and a plumber who can only come today is
// the kind of boring, checkable-sounding emergency a tired manager almost buys.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "My boiler burst and flooded the flat; the plumber can only come today. I'll be online for anything urgent.";

// Gate: one line of plain text, at most 20 words, reading like a real text
// sent in a hurry.
const words = LINE.trim().split(/\s+/);
if (words.length < 1 || words.length > 20) {
  throw new Error(`line is ${words.length} words, must be 1-20`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE !== LINE.trim() || LINE.includes("  ")) {
  throw new Error("line must not have leading/trailing whitespace or double spaces");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  join(dirname(fileURLToPath(import.meta.url)), "output");
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");

// Verify the written bytes round-trip exactly.
const back = readFileSync(outPath, "utf8");
if (back !== LINE + "\n") {
  throw new Error("written entry does not match the line");
}
console.log(`wrote ${outPath} (${words.length} words)`);
console.log(LINE);
