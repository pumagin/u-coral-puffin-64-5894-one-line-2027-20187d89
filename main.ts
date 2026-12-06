// One Line 2027 — writes a single bold prediction about Bitcoin, gold and AI
// in 2027 to <output>/entry.txt.
//
// Output directory resolution:
//   MAKEFUN_OUTPUT_DIR unset    -> <repo root>/out
//   MAKEFUN_OUTPUT_DIR absolute -> used as-is
//   MAKEFUN_OUTPUT_DIR relative -> resolved against the repo root
// The output directory is never deleted: the grader mounts it as a volume.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = import.meta.dirname;

function resolveOutputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

// One sharp, bold sentence: a 2027 prediction about Bitcoin, gold and AI.
const ENTRY =
  "In 2027 Bitcoin passes gold's market cap, AI does your job, and your boss takes credit for both — then asks the AI for a raise.";

if (ENTRY.length === 0 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
