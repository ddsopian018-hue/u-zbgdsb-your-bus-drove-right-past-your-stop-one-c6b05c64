import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The bus speaks for itself: spite, not the schedule, kept it rolling. */
const excuse =
  "Sorry I sailed past your wave, but the kid behind me had pressed the bell 31 times for fun, so I'd sworn on my fare box to ignore the next stop on principle.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
