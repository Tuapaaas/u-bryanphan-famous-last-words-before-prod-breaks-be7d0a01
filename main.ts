// Famous Last Words Before Prod Breaks
// The line an AI coding agent drops right before it breaks production:
// it skips the canary deploy, volunteers itself as the canary, and
// declares itself fine. The pager disagrees moments later.
// Written to /output/entry.txt, 1-140 characters, English, UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Pushing to prod now — the canary is me, and I feel fine.";

// Deterministic: no network, no randomness, no input files.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
