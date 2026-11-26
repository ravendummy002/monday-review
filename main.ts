// Monday, Reviewed in One Line — one line reviewing Monday.
// make.fun entry for
// u-zeroxfive-monday-reviewed-in-one-line-e55de3c1.
// Writes the review, one line, to /output/entry.txt.
//
// The review is funny because Monday is reviewed like a bad
// restaurant: it arrived uninvited, stayed too long, and
// brought Tuesday as a plus-one. One star. Would not recommend
// as a day — the review format is the joke, and Tuesday as a
// plus-one is the insult.

import * as fs from "node:fs";

const line =
  "Monday, reviewed: arrived uninvited, stayed too long, brought Tuesday as a plus-one. One star. Would not recommend as a day. Will be back next week, uninvited.";

const TOP = 200;

if (line.length < 1 || line.length > TOP) {
  throw new Error(`line must be 1-${TOP} characters; got ${line.length}`);
}
if (line.trim() === "" || line.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
