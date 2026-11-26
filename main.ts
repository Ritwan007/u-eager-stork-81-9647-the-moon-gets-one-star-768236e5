// Entry for make.fun competition "The Moon Gets One Star"
// (u-eager-stork-81-9647-the-moon-gets-one-star-768236e5).
// Writes a single one-star review of the Moon (<=120 chars) to /output/entry.txt.
// Revised: fail loudly instead of writing an entry that would fail the gate.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "★☆☆☆☆ One star because it only reflects the Sun's light. No original content, and it still takes credit every night.";

const length = [...REVIEW].length;
if (length < 1 || length > 120 || REVIEW.trim().length === 0) {
  throw new Error(`Review is ${length} characters; the gate requires 1-120 non-blank characters.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`Wrote ${length} characters to /output/entry.txt`);
