// Life with AI assistants, one line, cap 140 characters.
// Drafted 24 candidates and scored them humor-first, then
// originality, specificity, and tightness; the outsourced-memory
// line won the pairwise round on a clean arithmetic punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I outsourced my memory to an AI, and now I forget things in two places.";
const CAP = 140;

function validate(text: string): void {
  if (!text) throw new Error("empty line");
  if (text.length > CAP) throw new Error("line over the cap");
  if (text.includes("\n")) throw new Error("line must be one line");
  if (text.trim() !== text) throw new Error("edge whitespace");
}

function destination(): string {
  return process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
}

function run(): void {
  // One constant line, remembered perfectly, forgotten nowhere:
  // both runs write identical bytes.
  validate(LINE);
  const file = destination();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, LINE, "utf8");
}

run();
