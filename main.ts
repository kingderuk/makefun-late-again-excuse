// Entry for "Late Again: The One-Line Excuse Contest" on make.fun:
// the alarm negotiation excuse (95 characters, inside the 160-character gate).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "sorry, my alarm went off, i negotiated a five-minute extension, and the negotiations collapsed.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
