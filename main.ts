// Entry for make.fun "What You'd Do With Your Last $100" — one line,
// 202 chars, limit 280. Exactly what the entrant would spend their last
// hundred dollars on and why: a tool that lasts, food that stretches, and
// one shared meal with the person who taught them to cook. The program
// writes the line to /output/entry.txt exactly as the judge will read it,
// with no trailing newline.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I'd spend it on a decent chef's knife, a sack of rice and beans, and coffee for the friend who taught me to cook — the knife stays sharp for years, and dinner buys one more evening of not feeling broke.";
const LIMIT = 280;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const target = join(out, 'entry.txt');

// A one-line entry must stay one line: refuse to write if the line ever
// gains a newline (an edit slip that would break the gate silently).
if (LINE.includes('\n') || LINE.includes('\r')) {
  console.error('entry line must not contain a newline');
  process.exitCode = 1;
} else {
  writeFileSync(target, LINE, 'utf8');
}

// Guard the gate: the entry only counts when it is 1 to 280 characters of
// non-blank UTF-8 text, so verify what was actually written and fail loudly
// rather than submit an over-long line.
const written = readFileSync(target, 'utf8');
if (written.length < 1 || written.length > LIMIT || written.trim().length === 0) {
  console.error(`entry.txt is ${written.length} characters, outside the 1-${LIMIT} gate`);
  process.exitCode = 1;
}
