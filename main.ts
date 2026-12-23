import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "3:00 a.m., bedroom: I buzzed your ear, dodged your slap, and bit the ankle outside your blanket.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`${entry} (${entry.length} chars)`);
