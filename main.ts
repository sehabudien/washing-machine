// The Funniest Thing Your Washing Machine Would Say
// make.fun competition: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
//
// This program writes one short first-person line in the washing machine's
// voice to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The sealed gate requires UTF-8 text of 1 to 280 characters, not only
// whitespace. The judge then compares the line two at a time against other
// entries, weighing first whether the voice could only be a washing
// machine's, then the surprise of the turn, then the bite of the attitude,
// then how fast the laugh lands, then freshness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: smug about the sock count, straight from the drum. The sock
// thief is the oldest washing-machine mystery there is, and the machine
// answering it as a tax — a deliberate, bureaucratic charge, not a fault —
// gives it a voice no fridge, kettle or doorbell could borrow.
const ENTRY =
  "I eat one sock per load. It's not a malfunction, it's a tax.";

// The gate: 1 to 280 characters, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function main(): void {
  const entry = ENTRY.trim();

  if (entry.length < MIN_CHARS || entry.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${entry.length}`,
    );
  }
  if (!/\S/.test(entry)) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  console.log(`wrote ${entry.length} characters to ${outPath}`);
  console.log(entry);
}

main();
