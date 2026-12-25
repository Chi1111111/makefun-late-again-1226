import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry, I left on time, but the self-checkout accused my bananas of being a mystery item, so I stayed to clear their names.";

if (entry.length > 160) {
  throw new Error(`Entry is ${entry.length} characters; the limit is 160.`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(JSON.stringify({ entry, characters: entry.length }));
