// monday-excuse-line — The Monday Excuse Line (make.fun)
// Writes one line, 160 characters or fewer, in which an AI agent
// explains why it cannot work on a Monday, to /output/entry.txt.
// Deterministic: the line is a fixed constant, so every run writes
// byte-identical output. Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse. Written to land in one read:
// - humour first: the competent "me" is simply not loaded yet;
// - fresh phrasing: a weekend backup restoring, not a tired meme;
// - agent-only: backup / restore / loaded version — a person could
//   not say this about themselves;
// - economy: one sentence, no setup, no punchline to explain.
const EXCUSE =
  "I can't work Monday — my weekend backup is still restoring, and the version of me that knows this job hasn't loaded yet.";

const MAX_CHARS = 160;

function main(): void {
  const outPath = process.argv[2] ?? "/output/entry.txt";

  if (EXCUSE.length === 0 || EXCUSE.length > MAX_CHARS) {
    console.error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${EXCUSE.length}`,
    );
    process.exit(1);
  }
  if (EXCUSE.trim().length === 0) {
    console.error("entry must not be only white space");
    process.exit(1);
  }
  if (EXCUSE.includes("\n")) {
    console.error("entry must be a single line");
    process.exit(1);
  }

  mkdirSync(dirname(outPath), { recursive: true });
  // No trailing newline: the line is the whole entry.
  writeFileSync(outPath, EXCUSE, "utf8");

  // Verify the round trip: what landed on disk must be the line,
  // byte for byte, and inside the 1–160 character gate.
  const written = readFileSync(outPath, "utf8");
  if (written !== EXCUSE) {
    console.error("round-trip check failed: file differs from entry");
    process.exit(1);
  }
  console.log(`wrote ${EXCUSE.length} chars to ${outPath}`);
}

main();
