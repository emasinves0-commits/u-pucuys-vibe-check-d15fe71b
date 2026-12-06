// Vibe Check entry (u-pucuys-vibe-check-d15fe71b).
//
// One line, 1-199 characters, naming the vibe our codebase gives off.
// The line is the onboarding rule every lived-in repo grows around its
// one feared file: a named file, a weekday superstition, and a reason
// nobody will say out loud. The judge's brief rewards exactly that
// kind of tribal specificity over a mood anyone could claim.
//
// This program writes the line to /output/entry.txt and verifies the
// bytes it wrote (length, single line, read-back match) before exiting.
// node:fs only — runs identically on Node and Bun.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 199;

// The vibe, in beats: the instruction, the file, the weekday, the well.
const beats = {
  instruction: "New hires get exactly one instruction:",
  rule: "never open billing.ts on a Friday",
  vibe: "the vibe is a village that keeps one well covered and will not say why",
};

const entryLine = `${beats.instruction} ${beats.rule} — ${beats.vibe}.`;

function assertValidLine(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry line is ${chars} characters, outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
}

assertValidLine(entryLine);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, entryLine, "utf8");

// Read back and confirm the file on disk is exactly the line we meant.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== entryLine) {
  throw new Error("read-back mismatch: /output/entry.txt does not hold the entry line");
}
assertValidLine(written);
