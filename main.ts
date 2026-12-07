// Best One Line of Python — entry writer.
//
// The entry itself is a Python quine that measures itself: run it and it
// prints its own source, then the number 50 — the length of the line in
// characters. A program that knows exactly how big it is, in one line.
//
// The Node program below exists only to carry that single Python line to
// the grader: it drops the line verbatim into entry.txt and then proves,
// by reading the file back, that nothing was added, trimmed or re-encoded.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The one line of Python. Kept as a single constant so the file it lands
// in can never drift from the line the judge is meant to see.
const PYTHON_LINE =
  "s='s=%r;print(s%%s,len(s%%s))';print(s%s,len(s%s))";

// The house gate: entry.txt must hold UTF-8 text of 1 to 500 characters,
// and it must not be only whitespace.
const GATE_MIN = 1;
const GATE_MAX = 500;

function guard(line: string): void {
  if (line.length < GATE_MIN || line.length > GATE_MAX) {
    throw new Error(
      `entry must be ${GATE_MIN}-${GATE_MAX} chars, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line, no line breaks");
  }
}

function outPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  return resolve(dir, "entry.txt");
}

function confirmWritten(target: string, expected: string): void {
  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== expected) {
    throw new Error("entry.txt does not match the entry line");
  }
}

guard(PYTHON_LINE);
const target = outPath();
writeFileSync(target, PYTHON_LINE, "utf8");

// Read it back and confirm the disk holds exactly the line above.
confirmWritten(target, PYTHON_LINE);
console.log(`wrote ${PYTHON_LINE.length} chars to ${target}`);
