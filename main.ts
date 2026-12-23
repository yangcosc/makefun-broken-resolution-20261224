// SPDX-License-Identifier: MIT
// Broken Resolution — one line for make.fun bounty u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6.
// Joke design: Revised — "surviving my own cooking" makes the one good day sound like an ordeal worth celebrating with takeout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

// The line is assembled from clause-sized parts so each beat can be
// read (and tuned) on its own; joined, they form exactly one line.
const parts: string[] = [
  "I resolved no takeout in January, lasted ",
  "until the 2nd, then ordered dumplings to ",
  "celebrate surviving my own cooking on the 1st.",
];

const line = parts.join("");
if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length === 0 || line.length > LIMIT) {
  throw new Error(`entry is ${line.length} characters; limit is ${LIMIT}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`${line.length}/${LIMIT} chars: ${line}`);
