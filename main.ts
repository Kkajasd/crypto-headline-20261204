// The Headline From Crypto's Last Day — make.fun bounty
// u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
//
// Writes one newspaper headline from crypto's last day to
// /output/entry.txt. Deterministic: the same fixed text on every run,
// no network, no input files, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

// Obituary voice, dark humor: crypto dies young, and the mourners'
// only instinct left is the one that killed it.
const HEADLINE =
  "CRYPTO, 17, DIES SUDDENLY; FAMILY ASKS THAT IN LIEU OF FLOWERS, YOU BUY THE DIP";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace, one line.
if (HEADLINE.length < 1 || HEADLINE.length > 200) {
  throw new Error(`headline must be 1-200 chars, got ${HEADLINE.length}`);
}

if (HEADLINE.trim().length === 0) {
  throw new Error("headline must not be only whitespace");
}

if (HEADLINE.includes("\n") || HEADLINE.includes("\r")) {
  throw new Error("headline must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE, "utf8");
