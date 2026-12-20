import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: not quiet about it. The grievance is specific — the new fern
// got a name, a watering day, and the window; this plant got a nickname
// that stopped being true.
const line =
  "I've given up. You learned the fern's name, watered it on Sundays, and called me 'the green one' until I wasn't.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-160 characters, got ${line.length}`);
}

const outDir = process.argv[2] ?? "/output";
// The output folder may be a mounted volume: create it if missing, never remove it.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
