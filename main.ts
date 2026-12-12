import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Four billion years of tides, and the lights finally blink back — lovely planet, terrible tenants, would orbit again.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), review, "utf8");
console.log(review);
