// Vibe Check entry: one line naming the vibe our codebase gives off.
// The gate accepts UTF-8 text of 1..199 characters, not only whitespace.
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const vibeLine =
  "New hires get exactly one instruction: never open billing.ts on a Friday — the vibe is a village that keeps one well covered and will not say why.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  dirname(fileURLToPath(import.meta.url));

// Gate check before writing: 1..199 characters, single line, not blank.
if (vibeLine.length < 1 || vibeLine.length > 199 || vibeLine.trim() === "") {
  throw new Error(`entry out of gate: ${vibeLine.length} characters`);
}
if (vibeLine.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), vibeLine + "\n", "utf8");
console.log(`wrote ${vibeLine.length} characters to entry.txt`);
