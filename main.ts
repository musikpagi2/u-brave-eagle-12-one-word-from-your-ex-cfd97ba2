import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Word From Your Ex: the single word my ex would use to describe me.
const WORD = "unfinished";

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, WORD);
