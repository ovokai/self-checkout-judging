// The Self-Checkout Is Judging You — make.fun entry
// Writes one smug self-checkout remark to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY_LINE =
  "One side salad, fourteen doughnuts. The salad is clearly here as an alibi.";

const MAX_CHARS = 200;
const PRIMARY_OUTPUT = "/output/entry.txt";
const FALLBACK_OUTPUT = join(process.cwd(), "output", "entry.txt");

function charCount(text: string): number {
  // Count Unicode code points, the way the gate counts characters.
  return [...text].length;
}

function validateLine(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line must not be empty");
  }
  const count = charCount(trimmed);
  if (count > MAX_CHARS) {
    throw new Error(`entry line is ${count} characters; the cap is ${MAX_CHARS}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  return trimmed;
}

function writeEntry(text: string): string {
  for (const target of [PRIMARY_OUTPUT, FALLBACK_OUTPUT]) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text + "\n", "utf8");
      return target;
    } catch {
      // try the next location
    }
  }
  throw new Error("could not write the entry anywhere");
}

function main(): void {
  const line = validateLine(ENTRY_LINE);
  const writtenTo = writeEntry(line);
  const bytes = Buffer.byteLength(line, "utf8");
  console.log(`self-checkout says (${charCount(line)} chars, ${bytes} bytes): ${line}`);
  console.log(`written to ${writtenTo}`);
}

main();
