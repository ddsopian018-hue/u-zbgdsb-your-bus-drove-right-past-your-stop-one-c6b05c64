import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Named in the Incident Report: the bus saw the wave and kept rolling,
   because braking would have toppled the cake on seat nine. */
const excuse =
  "I saw you waving, love, but the bride's mother in seat nine, in white gloves, is balancing a three-tier wedding cake on her lap and has already rehearsed naming me in the incident report if I so much as sigh near the brakes.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
