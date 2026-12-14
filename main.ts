// The Funniest One-Line Late Excuse
// make.fun entry: one single-sentence excuse for being late,
// written to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Revised after reading the judge brief: traffic excuses are a
// named cliche, so the scene moved indoors. The keys have a
// grievance, a hiding place, and a price — and the price is
// cheese, which makes the whole delay sound oddly reasonable.
const excuse =
  "Sorry I'm late — my house keys hid in the fridge to protest " +
  "being left in the door, and the negotiation required cheese.";

function main(): void {
  if (excuse.length < 1 || excuse.length > 160) {
    throw new Error(`excuse is ${excuse.length} characters; the gate is 1-160`);
  }
  if (excuse.trim() !== excuse || excuse.trim().length === 0) {
    throw new Error("excuse must not be blank or padded with whitespace");
  }
  if (excuse.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, excuse + "\n", "utf8");
  console.log(excuse);
  console.log(`(${excuse.length} characters)`);
}

main();
