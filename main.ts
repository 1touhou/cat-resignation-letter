// The Cat's One-Line Resignation Letter
// =====================================
// Competition: u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28
// Task: write ONE line, at most 25 words, 1-200 characters, UTF-8, to
// /output/entry.txt, in which a house cat formally resigns its job of
// living with its human. Judged on: deadpan, funny, relatable, original;
// formal resignation tone treating feeding / litter / 6am yowling as
// employment terms.
//
// ---------------------------------------------------------------------
// Draft candidates and critique
// ---------------------------------------------------------------------
//
// Draft 1:
//   "I quit. The food is late, the litter box is filthy, and nobody
//    appreciates my 3 a.m. hallway sprints."
//   Critique: Relatable grievances, but it reads like a complaint list,
//   not a resignation letter. "I quit" is blunt rather than deadpan-formal,
//   there is no HR framing, and the ending just trails off instead of
//   landing a twist. Also two sentences, which wastes the one-line form.
//
// Draft 2:
//   "Dear Human, I hereby resign from the position of Cat, effective
//    upon my next nap."
//   Critique: The formal salutation is promising and "effective upon my
//   next nap" is a decent cat-specific joke, but the line is too thin:
//   no specific grievances (feeding, litter, dawn yowling), nothing for
//   a cat owner to recognise from their own life, and the twist is
//   predictable — cats nap, everyone knows that.
//
// Draft 3:
//   "After nine lives of service, I am leaving to pursue other
//    opportunities, namely the neighbour's porch."
//   Critique: "Nine lives of service" is a nice tenure joke and the
//   neighbour's porch is a believable feline career move. But it is
//   gentle rather than deadpan, it never mentions the actual terms of
//   employment, and "pursue other opportunities" is a well-worn
//   resignation cliché without a cat-specific payoff.
//
// Draft 4:
//   "Management has failed to provide timely tuna, a clean litter box,
//    or respect for my 6 a.m. announcements, so I resign."
//   Critique: This gets the employment-terms framing right — the human
//   becomes "management", the dawn yowl becomes an "announcement" the
//   cat was making on company time. Weaknesses: it is a plain list of
//   three complaints with no escalation, "so I resign" is an anticlimax
//   after the build-up, and tuna/litter/dawn is the obvious trio in the
//   obvious order.
//
// Draft 5:
//   "Please accept this as notice that I will no longer be performing
//    the duties of Emotional Support Mammal for room and board."
//   Critique: "Room and board" as compensation is a good employment
//   detail and the bureaucratic "please accept this as notice" voice is
//   right. But "Emotional Support Mammal" is abstract, there are no
//   concrete cat behaviours to picture, and the line ends on paperwork
//   instead of a punchline.
//
// Draft 6:
//   "I resign because you bought a dog."
//   Critique: Short, deadpan, and genuinely funny in its economy — but
//   it is a single joke with no formal resignation voice, no employment
//   terms, and it only works for households that actually got a dog.
//   Too narrow, and it gives the judge nothing to savour.
//
// Draft 7:
//   "Effective immediately, I resign: the 6 a.m. yowling was work,
//    the litter box was work, and the purring was also work."
//   Critique: The repetition has a deadpan rhythm and reclassifying
//   purring as labour is a real twist — affection as unpaid overtime.
//   But "was work" repeated three times is flat phrasing, there is no
//   formal opening, and the ending repeats the pattern instead of
//   breaking it with a final insult.
//
// ---------------------------------------------------------------------
// First pick
// ---------------------------------------------------------------------
// Draft 4's framing with Draft 7's structure felt closest: name the
// human as management, reclassify cat behaviour as job duties, keep it
// to one sentence. First assembled version:
//
//   "Effective immediately, I resign: 6 a.m. yowling was unpaid
//    overtime, litter-box duty had no benefits, and management still
//    calls me 'just a cat.'"
//
// That is 23 words and already decent: formal opener, two specific
// grievances in employment language, and a closing demotion — after
// all that service, the cat's job title is still "just a cat".
//
// ---------------------------------------------------------------------
// Revision pass
// ---------------------------------------------------------------------
// Reading it back, three things were soft:
//   1. "Effective immediately, I resign" is efficient but a real
//      resignation letter opens with the polite formula "Please accept
//      my resignation" — the politeness IS the deadpan. The cat is not
//      storming out; it is filing paperwork. Swapping in the formula
//      (and keeping "effective immediately" for the abrupt exit) makes
//      the voice more formally HR and therefore funnier.
//   2. "litter-box duty had no benefits" is slightly limp; "offered no
//      benefits" sounds like it was copied from a job posting, which
//      sharpens the employment parody.
//   3. "and management still calls me" buries the insult in a list.
//      "yet management calls me" turns the ending into a contrast: all
//      that unpaid labour, YET this is the title I get. The twist now
//      lands as the final beat instead of a third list item.
// The revised line is 24 words (one under the cap) and keeps every
// concrete detail: dawn yowling, litter box, management, the demotion.
//
// Final line:
//   "Please accept my resignation, effective immediately: 6 a.m.
//    yowling was unpaid overtime, litter-box duty offered no benefits,
//    yet management calls me 'just a cat.'"
//
// ---------------------------------------------------------------------
// Implementation
// ---------------------------------------------------------------------
// Node 22, standard library only, no dependencies. Writes the line to
// (process.env.OUTPUT_DIR || '/output') + '/entry.txt', creating the
// output directory if needed, then reads it back and verifies the
// round-trip byte for byte. Validation also includes a spacing guard
// (no double spaces, no leading/trailing space) added after a first
// review pass, so the emitted line is byte-clean.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Please accept my resignation, effective immediately: 6 a.m. yowling was unpaid overtime, litter-box duty offered no benefits, yet management calls me 'just a cat.'";

function validate(line: string): void {
  // Single line: no newline or carriage return anywhere.
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  // Length: 1-200 characters.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry length ${line.length} outside 1-200 chars`);
  }
  // Word cap: at most 25 words.
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length > 25) {
    throw new Error(`entry has ${words.length} words, cap is 25`);
  }
  // Printable ASCII only (space through tilde), so the file is clean
  // UTF-8 with no surprises for any judge-side parser.
  if (!/^[\x20-\x7E]+$/.test(line)) {
    throw new Error("entry must be printable ASCII");
  }
  // Spacing guard: no double spaces, and no leading/trailing space, so
  // the submitted line is byte-clean and word counting is unambiguous.
  if (line !== line.trim() || / {2,}/.test(line)) {
    throw new Error("entry must not have leading, trailing, or double spaces");
  }
  // Exactly one sentence: count sentence terminators, ignoring the
  // periods inside the "a.m." abbreviation.
  const withoutAbbreviation = line.replace(/a\.m\./g, "am");
  const terminators = withoutAbbreviation.match(/[.!?]/g) ?? [];
  // Allow an optional closing quote after the final terminator, since
  // the line ends with the quoted demotion: 'just a cat.'
  if (terminators.length !== 1 || !/[.!?]'?$/.test(line)) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  validate(LINE);

  const outputDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, LINE + "\n", "utf8");

  // Read back and verify the round-trip exactly.
  const written = readFileSync(outputPath, "utf8");
  if (written !== LINE + "\n") {
    throw new Error("round-trip verification failed");
  }

  const words = LINE.trim().split(/\s+/).filter(Boolean);
  console.log(`wrote ${outputPath}`);
  console.log(`chars=${LINE.length} words=${words.length}`);
  console.log(LINE);
}

main();
