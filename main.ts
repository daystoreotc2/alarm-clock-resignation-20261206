// u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2:
// "Your Alarm Clock's Resignation Letter, In One Line".
//
// A real resignation in one line: the clock quits effective Monday,
// names its grievance (4,217 snoozes), and hands over to the rooster
// next door, who starts at dawn and does not negotiate. The humour
// comes from how seriously the clock takes its job.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Dear Owner, I resign effective Monday. After 4,217 snoozes, 6 a.m. is no longer a time but a rumor. My replacement, the rooster next door, starts at dawn and does not negotiate.";

// Guard: the gate rejects entries over 199 characters, so fail loudly
// here rather than shipping an invalid entry.
if (TEXT.length > 199) {
  throw new Error(`entry is ${TEXT.length} chars, over the 199 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
