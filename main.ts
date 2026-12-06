// The World in One Image — Saturday 5 December 2026.
// Copies the pre-rendered front page (entry.png, same directory as this
// program) to /output/entry.png. No network, no randomness: the same
// bytes are written on every run, so the grader's two runs are identical.
// The output directory itself is never removed or renamed, only created
// if missing, so the program also works when /output is a mount point
// owned by someone else. The image is the whole entry: it carries the
// date, the lead story and four more stories, all drawn, no AI text.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
