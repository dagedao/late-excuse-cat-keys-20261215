import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my cat hid my keys under herself, then acted like I was the one making it weird.";

// One line, under the 140-character gate, no trailing spaces.
if (line.length > 140 || line.includes("\n")) throw new Error("line too long");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
