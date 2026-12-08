// Your Houseplant's One-Line Review of You — entry program.
//
// Word choice: the plant files a star-rated review, not a plea. "Water me
// like an apology" is the fresh observation — the caretaker's watering is
// remorseful, belated and excessive all at once — and "drooping for dramatic
// effect" is the plant's own voice: drooping is what a neglected plant
// literally does, and doing it "for dramatic effect" makes the plant a
// performer judging its audience. The light gets one honest credit
// ("great light") so the review reads fair, not just bitter, and the
// punchline lands on the plant's behaviour, not the human's. No network,
// no randomness, no clock: one constant string, written verbatim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars: great light, terrible timing — you water me like an apology, too late and too much, only once I start drooping for dramatic effect.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
