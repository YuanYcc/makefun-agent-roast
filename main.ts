import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of an AI agent, at most 160 characters.
// The behaviour being roasted: retrieval gave it citations, not correctness,
// so its wrong answers now arrive fully sourced and totally confident.
const line =
  "My agent read 40,000 pages of docs, so now when it's wrong, it's wrong with citations, footnotes, and total confidence.";

if (line.length === 0 || line.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
