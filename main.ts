// The Houseplant's Complaint, One Line: entry program.
// Writes the text a houseplant sends its owner after a week without water to /output/entry.txt.
// Gate: UTF-8 text of 1 to 140 characters; the brief: one line of at most 20 words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

// Revision 2: fewer words, and the accusation lands on the last word.
const LINE = "Been leaning toward the window all week. Not for the light. For your neighbour. She waters hers.";

function check(text: string): string {
  const t = text.trim();
  if (/\n/.test(t)) throw new Error("entry must be one line");
  const size = Math.max([...t].length, Buffer.byteLength(t, "utf8"));
  if (size < 1 || size > MAX_CHARS) throw new Error(`entry is ${size} chars/bytes; the gate allows 1-${MAX_CHARS}`);
  const words = t.split(/\s+/).length;
  if (words > MAX_WORDS) throw new Error(`entry is ${words} words; the brief allows ${MAX_WORDS}`);
  return t;
}

const text = check(LINE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.split(/\s+/).length} words, ${[...text].length} chars to ${join(outDir, "entry.txt")}`);
