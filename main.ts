// It Works on My Machine: One Line Excuse — make.fun entry.
// Writes exactly one line — the excuse right after "it works on my
// machine" when it clearly does not work anywhere else — to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It works on my machine — where the .env still holds 23 undocumented keys, the cache serves Tuesday's 6 p.m. data, and it died at 2:14 a.m. while Sarah from QA watched.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
