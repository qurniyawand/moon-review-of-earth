import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Four billion years of tides, and the lights finally blink back — lovely planet, terrible tenants, would orbit again.";

// The gate requires 1-140 characters and a single line; fail loudly instead of writing an invalid entry.
if ([...review].length < 1 || [...review].length > 140) {
  throw new Error("review must be 1-140 characters");
}
if (review.includes("\n") || review.includes("\r")) {
  throw new Error("review must be a single line");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), review, "utf8");
console.log(review);
