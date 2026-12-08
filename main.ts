import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Build {{APP}} in {{STACK:TS strict}}. Non-negotiables: no any/as/@ts-ignore/non-null !; validate every boundary (zod), return Result<T,E>, never throw across layers; pure core, effects only at edges; no TODO/stubs.
Order: 1) spec + acceptance tests 2) types/schemas 3) implementation 4) unit+edge tests (empty/null/overflow/timeout/race) 5) gates: tsc --noEmit, lint, tests, build—all green or not shipped.
Fix root causes, never silence errors; stuck twice → shrink scope, don't hack. Verify: rerun gates, re-read full diff (leaks, dead code, unhandled rejects), run app end-to-end once.
Report proof: pasted gate outputs (0 errors), test count, files changed, residual risks. Params: {{MODE:feature|fix|refactor}} {{TESTS:vitest}} {{DB:none|sqlite|pg}} Please be careful and thorough throughout.`;

function validate(text: string): string[] {
  const e: string[] = [];
  if (text.length < 1 || text.length > 1000) e.push("length 1-1000");
  if (!text.includes("{{APP}}")) e.push("needs {{APP}} placeholder");
  if (!text.includes("tsc --noEmit")) e.push("needs build gate");
  if (!/lint/.test(text)) e.push("needs lint gate");
  if (!/Verify:/.test(text)) e.push("needs verification loop");
  if (!/Report proof:/.test(text)) e.push("needs proof requirement");
  if (!/no any/.test(text)) e.push("needs strict-typing ban");
  if (!/Result<T,E>/.test(text)) e.push("needs explicit error handling");
  if (!/Params:/.test(text)) e.push("needs reusable params");
  return e;
}

function selfTest(): void {
  const bad = ["", "x".repeat(1001), "Build an app, be careful.", "Build {{APP}} with tsc --noEmit only."];
  for (const b of bad) if (validate(b).length === 0) throw new Error("invalid accepted: " + b.slice(0, 30));
  const errs = validate(ENTRY);
  if (errs.length) throw new Error("ENTRY invalid: " + errs.join(", "));
}

selfTest();
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, ENTRY);
if (readFileSync(file, "utf8") !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${ENTRY.length} bytes=${Buffer.byteLength(ENTRY)}`);
