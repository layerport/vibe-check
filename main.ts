// SPDX-License-Identifier: MIT
// Vibe Check — a one-file program that writes one sentence naming the vibe
// this very repo gives off. No network, no randomness, no clock: the line
// below is the whole point of the repo, and the repo is the whole point
// of the line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The vibe, in one sentence: this repo is a confession booth with a
// single-file congregation.
const ENTRY =
  "This repo’s vibe is a one-file confession booth: main.ts, three badges and a LICENSE all exist just to write this one sentence about themselves.";

// The gate wants 1–199 characters, one line, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside 1–199`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
