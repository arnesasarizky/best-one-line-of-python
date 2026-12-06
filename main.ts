// Best One Line of Python — entry program.
//
// The entry is a single line of Python, composed for this bounty: a quine
// that prints its own source and then reports its own length in characters.
// Run it and the output is the line itself, followed by the number 50 —
// a program that knows exactly how big it is.
//
//   s='s=%r;print(s%%s,len(s%%s))';print(s%s,len(s%s))
//
// The Node program below writes that line verbatim to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a self-reproducing, self-measuring one-liner (50 chars).
const LINE =
  "s='s=%r;print(s%%s,len(s%%s))';print(s%s,len(s%s))";

// The bounty caps the entry at 280 characters (the gate allows 1-500);
// staying far under the cap keeps every character earning its place.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(
    `entry line must be 1-280 chars (bounty limit), got ${LINE.length}`,
  );
}
if (LINE.includes("\n") || LINE.trim() === "") {
  throw new Error("entry line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Round-trip: the file must hold the line byte-identical, nothing else.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}

console.log(`wrote entry.txt (${LINE.length} chars)`);
