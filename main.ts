// SPDX-License-Identifier: MIT
// The One-Sentence Office Joke-Off — one original office-life joke,
// written to /output/entry.txt as exactly one sentence under 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My out-of-office reply is the only email I've ever sent that got an instant response — from my manager, asking if I could check one thing while I'm away.";

// The gate requires 1–199 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of writing an entry the gate would refuse.
if (joke.length < 1 || joke.length > 199 || !joke.trim()) {
  throw new Error(`joke is ${joke.length} characters; the gate needs 1–199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
