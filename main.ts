// Late Again: The One-Line Excuse-Off
// Writes one original excuse for arriving late to /output/entry.txt.
// Node 22+, stdlib only.
//
// The joke: a commuter so conditioned by late trains that punctuality
// itself looks like the mistake — so they wait for the late one instead.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "My train arrived on time, so I assumed it was the wrong one and waited for the late one out of loyalty.";

// Self-check the competition gate before writing: one line, 1-140 chars.
if (!excuse || excuse.length > 140 || excuse.includes("\n")) {
  throw new Error(`entry fails the gate: ${excuse.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
