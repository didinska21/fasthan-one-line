import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "FastHan: free PDF and image tools in your browser — no signup, no install, fix your file right now.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!line.trim() || [...line].length > 120 || /[\r\n\u2028\u2029]/u.test(line)) {
  throw new Error("Entry must be one nonblank line of 1–120 characters.");
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line, "utf8");
