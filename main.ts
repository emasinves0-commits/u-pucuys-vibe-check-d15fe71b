// Vibe Check entrypoint (revision build): emits the single sealed line
// naming the vibe our codebase gives off. The grader runs with cwd=/
// and a read-only repo mount, so the destination comes from the
// environment, never from a path relative to this file.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The sealed vibe line, byte for byte: a billing cron with a desperate
// name, a CSV mailed into the void, and finance reading subject lines.
const sealedVibe =
  "Our billing runs on a cron job named `final_FINAL2` that emails a CSV to a mailbox nobody monitors, and finance reconciles the month from the subject lines.";

// The bounty gate accepts UTF-8 text of 1..199 characters on one line;
// refuse to ship anything outside it rather than fail silently later.
function assertGate(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`vibe line out of gate: ${line.length} characters`);
  }
  if (line.includes("\n") || line.trim() === "") {
    throw new Error("vibe line must be one non-blank line");
  }
}

// Destination precedence: an explicit OUTPUT_PATH wins; otherwise the
// grader's MAKEFUN_OUTPUT_DIR receives entry.txt; last resort is the
// directory holding this file (local runs only).
function resolveDestination(): string {
  const explicit = process.env.OUTPUT_PATH;
  if (explicit && explicit.length > 0) return explicit;
  const graderDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (graderDir && graderDir.length > 0) return join(graderDir, "entry.txt");
  return join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
}

assertGate(sealedVibe);
// Byte-exact guard: the sealed line is 156 ASCII characters; fail loudly
// if a future edit silently alters the entry the gate was won with.
if (Buffer.byteLength(sealedVibe, "utf8") !== 156) {
  throw new Error(
    `sealedVibe must be 156 bytes, got ${Buffer.byteLength(sealedVibe, "utf8")}`,
  );
}
const destination = resolveDestination();
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, sealedVibe + "\n", { encoding: "utf8", mode: 0o644 });
// writeFileSync's mode is masked by umask; pin 0644 explicitly so the
// grader always sees the permissions the spec promises.
chmodSync(destination, 0o644);
console.log(`wrote ${sealedVibe.length} characters to entry.txt`);
