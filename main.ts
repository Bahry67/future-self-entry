// Letter to Your Future Self: One Crypto Lesson entry.
//
// Writes one short letter to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The gate allows 1-500 characters of UTF-8 text. The letter picks a single
// moment, says plainly what it taught, and leaves the future self something
// to hold on to: a balance you cannot move is not money you have.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The letter. Address, memory, lesson, changed habit, closing — one piece.
const letter = `Dear future me,

Remember the hospital billing desk. My exchange balance looked fine on the screen, but withdrawals were paused — and a number I couldn't move couldn't pay for anything. That was the lesson: money you cannot withdraw is only a screenshot of money.

So now I test-send a little off every exchange the day it arrives, and our emergency fund never lives there. Be boring with what keeps us safe; be brave only with what we can lose.

— the me who learned at a desk, not a chart`;

function main(): void {
  const text = letter.trim();
  // Count Unicode code points, not UTF-16 code units, so the check
  // matches the gate's character window even for characters outside
  // the basic multilingual plane. The written file adds one trailing
  // newline; keep the whole file inside the gate's 1-500 window.
  const characters = [...text].length;
  if (characters === 0 || characters + 1 > 500) {
    throw new Error(`letter must be 1-499 characters, got ${characters}`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), text + "\n", "utf8");
}

main();
