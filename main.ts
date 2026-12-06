// The One-Sentence Office Joke-Off
// Writes one original office-life joke (exactly one sentence, under 200
// characters) to /output/entry.txt. Deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My manager put the office plant on the org chart because it's the only one of us that grows without a performance review.";

// Gate check (mirrors the scorer): 1–199 characters, not only whitespace,
// exactly one sentence (a single terminal period, no other sentence ends).
const chars = [...JOKE].length;
if (chars < 1 || chars > 199 || JOKE.trim().length === 0) {
  throw new Error(`joke must be 1-199 characters, got ${chars}`);
}
const sentenceEnds = JOKE.match(/[.!?]/g) ?? [];
if (sentenceEnds.length !== 1 || !JOKE.endsWith(".")) {
  throw new Error("joke must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
