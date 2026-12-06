// Vibe Check entrypoint — writes the one-line entry to the grader output dir.
// Path resolution: OUTPUT_PATH wins, then MAKEFUN_OUTPUT_DIR/entry.txt,
// then the default /output/entry.txt. The grader runs with cwd=/ and a
// read-only /bot, so every write must land in the resolved output dir.

import { writeFileSync, mkdirSync, chmodSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_LINE =
  "Our prod runs on a 2011 ThinkPad named `PROD`; the one admin who knows the WiFi password takes it home every night, so our SLA is whatever his train wifi allows.";

function resolveOutPath(): string {
  if (process.env.OUTPUT_PATH) return process.env.OUTPUT_PATH;
  if (process.env.MAKEFUN_OUTPUT_DIR)
    return `${process.env.MAKEFUN_OUTPUT_DIR}/entry.txt`;
  return "/output/entry.txt";
}

const outPath = resolveOutPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY_LINE, "utf8");
chmodSync(outPath, 0o644);

const written = readFileSync(outPath, "utf8");
if (written !== ENTRY_LINE) {
  throw new Error(`read-back mismatch: ${outPath} does not hold the entry line`);
}

const byteCount = Buffer.byteLength(written, "utf8");
if (byteCount < 1 || byteCount > 199) {
  throw new Error(`entry length out of gate: ${byteCount} bytes`);
}
