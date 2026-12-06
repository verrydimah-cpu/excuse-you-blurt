import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Excuse You Blurt Out After Wiping Production
// One line, 140 characters or fewer, written to entry.txt.
const excuse =
  "Good news: it ran in 0.2 seconds with zero replica lag. Bad news: that was prod, and our backup is just a screenshot someone took in March.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
console.log(excuse);
