import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const entryPath = "/output/entry.txt";

// Plan B + Bambi: the backup deer with a name nobody forgets.
const naming =
  "Name him Plan Bambi — he only clocks in when the other nine call in sick.";

async function main(): Promise<void> {
  await mkdir(dirname(entryPath), { recursive: true });
  await writeFile(entryPath, `${naming}\n`, "utf8");
  console.log(naming);
}

await main();
