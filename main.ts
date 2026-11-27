// One Word for Your Wi-Fi — make.fun bounty entry.
//
// Writes a single original word describing home Wi-Fi to
// /output/entry.txt, exactly as the competition's gate requires:
// UTF-8 text, 1 to 20 characters, not only whitespace, one word.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Candidates judged against the brief (one word describing Wi-Fi as
// lived, then funny at once, then true, then a surprising angle,
// then readable with no context):
//   Buffering, Loading, Haunted, Moody, Temperamental, Vanishing,
//   Teasing, Mythical, Decorative, Emotional, Disappearing,
//   Dramatic, Unreliable, Flickering, Tease, Hideandseek.
// Rejected: Buffering / Loading / Unreliable — everyone's first
// reach, so they lose on freshness. Ghosting / Gaslighting —
// already in the field. Mythical — funny, but needs a beat to
// connect. Hideandseek — a game name, not a description.
// Winner: "Decorative" — the Wi-Fi is decorative: full bars, pretty
// router lights, nothing loads. It describes the Wi-Fi as lived
// (the signal is there, the internet is not), lands in one beat,
// and nobody's first reach is calling their Wi-Fi furniture.
const WORD = "Decorative";

function main(): void {
  // Enforce the competition's gate locally: 1 to 20 characters.
  if (!(WORD.length >= 1 && WORD.length <= 20)) {
    throw new Error(`word is ${WORD.length} chars, gate needs 1-20`);
  }
  if (!WORD.trim()) {
    throw new Error("word must not be only whitespace");
  }
  if (/\s/.test(WORD)) {
    throw new Error("entry must be a single word");
  }
  // A single word: letters only, no digits or punctuation smuggled
  // in (the judge compares raw words, so "word!" is not one word).
  if (!/^[A-Za-z]+$/.test(WORD)) {
    throw new Error("entry must be letters only");
  }
  // No control characters either: the judge reads the raw bytes, so a
  // stray newline would make the entry two lines instead of one word.
  if (/[\u0000-\u001f\u007f]/.test(WORD)) {
    throw new Error("entry must not contain control characters");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
  // Read it back: the file the judge sees must be exactly the word.
  const roundTrip = readFileSync(`${outDir}/entry.txt`, "utf8");
  if (roundTrip !== WORD) {
    throw new Error(`round-trip mismatch: ${JSON.stringify(roundTrip)}`);
  }
  // 10 characters: one word, inside the 1-20 gate.
  console.log(`wrote ${WORD.length} chars to ${outDir}/entry.txt`);
}

main();
