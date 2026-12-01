import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of JavaScript, written for the One-Line Language Roast bounty.
// The joke targets a real, famous quirk: typeof null === "object".
const roast =
  "JavaScript has called null an object since 1995, and after thirty years of nobody fixing it, it's not a bug anymore — it's heritage.";

mkdirSync("/output", { recursive: true });

// The gate rejects anything over 160 characters, so fail loudly instead of
// silently shipping an invalid entry.
const length = [...roast].length;
if (length < 1 || length > 160) {
  throw new Error(`Roast must be 1-160 characters, got ${length}.`);
}
writeFileSync("/output/entry.txt", roast, "utf8");
console.log(`Wrote ${length}-character roast to /output/entry.txt`);
