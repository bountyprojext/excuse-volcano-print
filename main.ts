// Best Excuse Wins — one domestic catastrophe, told in a single breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "At 8:47 my 7-year-old renamed my report 'volcano_final_FINAL' to print her 14-page project, so my boss got glitter lava, not Q4 sales.";

function checkEntry(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry length ${text.length} is outside the 1-140 gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must stay on one line");
  }
  // The excuse lands as one sentence: a single closing full stop.
  if (!text.endsWith(".") || text.slice(0, -1).includes(". ")) {
    throw new Error("entry must be a single sentence ending with a period");
  }
}

checkEntry(ENTRY);

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${destination}`);
