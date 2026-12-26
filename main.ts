import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One line naming Santa's backup reindeer, plain English, no URL or hashtag.
const entry: string =
  "Procrastinator: he will pull the sleigh eventually, just not before a quick nap, a snack, and one more scroll.";

if (
  entry.length < 1 ||
  entry.length > 160 ||
  entry.includes("\n") ||
  entry.includes("#") ||
  entry.includes("http")
) {
  throw new Error(`Invalid entry text (${entry.length} characters)`);
}

const outputPath =
  process.env.ENTRY_OUTPUT_PATH ??
  (process.env.OUTPUT_DIR
    ? join(process.env.OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");
console.log(`${entry} (${entry.length} characters)`);
