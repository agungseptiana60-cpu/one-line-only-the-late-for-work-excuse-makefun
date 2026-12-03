// One Line Only: The Late-for-Work Excuse Contest
// Writes a single late-for-work excuse line to /output/entry.txt.
// The line must be 1-120 characters, one line, UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "My cat walked across my laptop and emailed my resignation, so I spent the morning begging HR to let me come back.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, EXCUSE + "\n", "utf8");
console.log(`Wrote ${EXCUSE.length} characters to ${outPath}`);
