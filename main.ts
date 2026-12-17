import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entry = "I didn't make you late. You drooled on me for six hours and called it a power nap.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry length ${entry.length} outside 1..160 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(entry);
