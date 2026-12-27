// Fridge Complaint — one line, written exactly as judged.
// The fridge addresses its owner directly: treated as a phone cooler,
// then left holding the phone until the 6:14 alarm gives it away.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You put your overheating phone in me to cool down, forgot it, and only found it when your 6:14 alarm went off inside the butter.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
