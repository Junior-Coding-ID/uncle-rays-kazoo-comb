// SPDX-License-Identifier: MIT
// Uncle Ray's $2 Kazoo Comb — entry runner for the make.fun bounty
// "Sell a Comb to a Bald Man in One Line".
//
// The pitch itself lives in entry.txt next to this file. This program
// only carries it into the grader's output file, then reads the copy
// back and refuses to exit cleanly unless every byte matches.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sales line, read from the file beside this module — never typed
// into the code, so the file on disk stays the single source of truth.
const sourcePath = new URL("./entry.txt", import.meta.url);
const line = readFileSync(sourcePath, "utf8");

// Enforce the bounty gate up front: 1 to 199 characters, and more than
// blank space. Catching a bad line here beats a silent rejection by
// the sealed scorer after the run.
const characters = [...line].length;
if (characters < 1 || characters > 199 || line.trim().length === 0) {
  throw new Error(`entry is ${characters} characters; the gate needs 1-199 non-blank characters`);
}

// The grader hands us its output directory through the environment;
// without it we fall back to the standard /output location.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line, "utf8");

// Read the copy back and compare it with the source. If even one byte
// drifted, fail loudly instead of handing the grader a wrong line.
const back = readFileSync(outPath, "utf8");
if (back !== line) {
  throw new Error("output does not match entry.txt byte for byte");
}

// Report the size the gate cares about: characters first, then bytes.
const bytes = Buffer.byteLength(line, "utf8");
console.log(`wrote ${characters} characters (${bytes} bytes) to ${outPath}`);
