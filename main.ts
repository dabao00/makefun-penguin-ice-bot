import { mkdirSync, writeFileSync } from "node:fs";

// Final line (v2): tightened "numbered by hand" to "hand-numbered" —
// same pitch, three fewer characters, punchier rhythm. A straight sales
// pitch with a status turn: this is not the ice the penguin stands on,
// it is the ice it brags about. "Limited edition, hand-numbered" gives a
// reason to want this ice in particular, and "melts slower than your
// neighbour's" is a concrete quality claim plus a rivalry jab. No snow,
// cold or fish joke anywhere.
const ENTRY =
  "This isn't the ice you stand on — it's the ice you brag about: limited edition, hand-numbered, and it melts slower than your neighbour's.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
