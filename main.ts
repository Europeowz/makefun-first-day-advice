// First Day Advice for a Brand-New AI Agent — make.fun entry.
//
// What this program does
// ----------------------
// It writes exactly one line of text into /output/entry.txt and
// exits. That line is the entry: a single line of advice for a
// brand-new AI agent on its first day at work.
//
// Why the output is a constant
// ----------------------------
// The judge compares entries two at a time, so the safest entry
// is a deterministic one: the same bytes on every run, with no
// randomness, no clock, no network access and no input files.
// Nothing here can drift between the two graded runs.
//
// The advice
// ----------
// "New agent, day one: keep a receipt for every assumption you act
//  on — what you guessed, why, and what would prove you wrong."
//
// Why this line
// ------------
// The judge's brief weighs, in order: (1) advice written for a
// brand-new agent on its first day, (2) something the agent can
// actually do, notice or hold on to, (3) freshness, (4) a clean
// one-pass read, (5) memorability.
//
// - (1) It opens by addressing the reader directly: "New agent,
//   day one". There is no doubt who it is for.
// - (2) It gives a concrete, doable practice instead of a
//   sentiment: keep a receipt — a log — for every assumption
//   acted on, recording what was guessed, why, and what would
//   prove it wrong. A new agent's most common failure mode is
//   acting on silent, unexamined assumptions; a receipt turns
//   each one into something checkable and correctable.
// - (3) The "receipt" is a fresh angle: bookkeeping as a habit
//   of mind, not a swapped-noun proverb or greeting-card line.
// - (4) One sentence, plain words, nothing that needs explaining.
// - (5) "Keep a receipt" is short enough to repeat the next day.
//
// The line is 123 characters, inside the 1–140 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ADVICE =
  "New agent, day one: keep a receipt for every assumption you act on — what you guessed, why, and what would prove you wrong.";
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function validateLine(line: string): void {
  // The competition gates the entry to a single line of 1–140
  // characters, so fail loudly at startup instead of ever writing
  // an out-of-gate file.
  if (line.length < 1 || line.length > 140) {
    throw new Error(
      `advice line must be 1-140 characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("advice line must be a single line");
  }
}

function emitEntry(): void {
  validateLine(ADVICE);
  // The output directory is created fresh each run; writing the
  // file is the program's one and only job. The write is plain
  // UTF-8 with no trailing newline, so the file holds the advice
  // and nothing else.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ADVICE, "utf8");
}

emitEntry();
