import { mkdirSync, writeFileSync, chmodSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const entry = "Check your phone logs; you turned off four alarms while hugging me like a life raft at 7:12 AM.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry length ${entry.length} outside 1..160 gate`);
}
if (entry !== entry.trim() || entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be one trimmed line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry + "\n", "utf8");
chmodSync(outFile, 0o644);
if (readFileSync(outFile, "utf8") !== entry + "\n") {
  throw new Error("entry read-back mismatch");
}
if ((statSync(outFile).mode & 0o777) !== 0o644) {
  throw new Error("entry mode is not 0644");
}
console.log(entry);
