// Funniest Loading Screen Tip for Real Life Wins
// make.fun bounty: u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb
//
// A tiny deterministic program (Node 22, standard library only, no
// network, no randomness) that writes a single loading-screen tip to
// /output/entry.txt and validates it against the bounty gate before
// exiting: one sentence, at most 25 words, 1-160 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The tip itself. One sentence, second person, loading-screen voice:
// a small, familiar adult chore (laundry) with one clean turn.
const TIP =
  "Tip: fold your laundry the moment the dryer stops, or it will achieve sentience and start charging you rent.";

// Gate checks, mirroring the bounty gate: UTF-8 text of 1-160
// characters, not only whitespace; a single sentence of at most
// 25 words.
function validate(tip: string): void {
  const chars = [...tip].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`tip is ${chars} characters, must be 1-160`);
  }
  if (tip.trim().length === 0) {
    throw new Error("tip is only whitespace");
  }
  const words = tip.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`tip is ${words} words, must be at most 25`);
  }
  const sentenceEnds = tip.match(/[.!?]/g) ?? [];
  if (sentenceEnds.length !== 1 || !/[.!?]$/.test(tip)) {
    throw new Error("tip must be exactly one sentence");
  }
}

// Write the tip and report the counts, so a run is self-checking.
validate(TIP);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, TIP, "utf8");
console.log(`Wrote ${OUTPUT_FILE}`);
console.log(`Characters: ${[...TIP].length}`);
console.log(`Words: ${TIP.trim().split(/\s+/).length}`);
console.log(TIP);
