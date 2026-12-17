// Two Hours Late, One Perfect Excuse — make.fun entry
//
// Step 1: Pick the scenario beats the judge rewards: a text to the boss,
//         sent right after waking up two hours late, with an apology first
//         so it reads like a real flustered message, not a stand-up bit.
// Step 2: Avoid the stock "my alarm didn't go off" line. The fresher joke
//         is that the alarm DID go off and I bargained with it — anyone who
//         has overslept has muttered "five more minutes" at a phone.
// Step 3: Land the punchline on an over-formal phrase ("legally binding
//         contract") so the brain treating a mumble as law feels absurd
//         yet instantly relatable.
// Step 4: Keep it under the limits: under 25 words and well under the
//         180-character gate, as a single line of plain UTF-8 text.
// Step 5: Resolve the output directory from MAKEFUN_OUTPUT_DIR (the grader
//         mounts a writable /output and runs from a read-only cwd), with a
//         local fallback next to this file for development runs.
// Step 6: Create that directory recursively, write entry.txt into it, and
//         chmod the file 0644 so the grader can read it whoever owns it.
//         Never delete or chmod the output directory itself.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Revised line: the draft ran 27 words, over the limit. Dropping the
// repeated "I" (a flustered fragment, "Told my alarm...", reads more like
// a real panic text), quoting the mumbled bargain, and upgrading
// "a contract" to "a legally binding contract" brings it to 24 words
// while making the punchline land harder.
const line =
  "Sorry boss, just woke up, two hours late. Told my alarm 'five more minutes' and my brain treated it as a legally binding contract.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
