import * as fs from "node:fs";
import * as path from "node:path";

// One-line status (259 chars, gate <=280). No trailing newline:
// entry.txt, stdout, and $MAKEFUN_OUTPUT_DIR/entry.txt must match byte for byte.
const entry: string = "Quick update: my 8-minute patch for a mislabeled button in checkout.tsx took 3 days, 21,076 lines, 4 rewrites and $7,300 in refunds; Dana in Support now has a script for my 'improved' checkout and Finance froze my deploy key — roadmap: officially accelerated!";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath: string = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
