// One Word Monday — make.fun entry (program/v1).
// Writes exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate (RULES.txt): entry.txt must be UTF-8 text of 1..16 characters,
// not only whitespace. "Mondayitis" is 10 letters, plus the trailing
// newline makes 11 characters — comfortably inside the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My pick: "Mondayitis".
// Why this word, in my own reasoning:
// - It names Monday as an ailment. The "-itis" suffix is the joke and
//   the feeling at once: everyone knows what it is to wake up on a
//   Monday feeling vaguely unwell, heavy-headed, allergic to the alarm.
//   No explanation is needed; the word diagnoses you on sight.
// - It is fresh, not the first word anyone reaches for. The field is
//   crowded with "Reboot", "Buffering", "Snooze", "Dread", "Mondaze"
//   and "Reentry" — all already taken in this bounty — while
//   "Mondayitis" was nowhere among the 149 entries filed so far.
// - It carries wit and a little warmth: it is self-mocking rather
//   than bleak. Monday is not a tragedy here, it is a mild, recurring
//   condition you catch every week and recover from by Tuesday.
// - It works alone. It contains "Monday" itself, so the judge never
//   has to guess what day it is about, and it is a single word with
//   no spaces, no punctuation, no emoji crutch. I chose a word over
//   an emoji deliberately: an emoji (a tired face, an alarm clock)
//   says "Monday is tiring" and nothing more, while "Mondayitis"
//   adds the wit — the diagnosis — that the judge's brief rewards.
//   The trailing newline is kept on purpose: the gate counts it,
//   10 letters + 1 newline = 11 characters, still inside 1..16,
//   and it matches how the sample entries format entry.txt.
const WORD = "Mondayitis";

const TEXT = WORD + "\n";

// Gate: entry.txt must be UTF-8 text of 1..16 characters, not only
// whitespace, and a single word with no spaces. Fail loudly here
// rather than submitting an invalid entry.
if (TEXT.length < 1 || TEXT.length > 16) {
  throw new Error(
    `entry.txt would be ${TEXT.length} characters, outside the 1..16 gate`,
  );
}
if (/\s/.test(WORD)) {
  throw new Error("entry must be a single word with no spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
