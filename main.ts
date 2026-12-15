// Missed the 9 AM Call? Best One-Line Excuse Wins
//
// Method (reinforcement-learning one-liner template):
//   1. Draft >= 20 candidates across >= 4 families.
//   2. Score each on the judge's five axes, in the judge's order:
//      one-line excuse / believable / lands a laugh / tight /
//      avoids the worn standards (alarm, traffic, oversleeping).
//   3. Pairwise tournament among the top five.
//   4. Compress the winner three ways; keep the shortest version
//      that still carries the concrete anchor and the last-clause twist.
//   5. Gate: one line, 1-120 characters (aim 75-110), then write
//      entry.txt to OUTPUT_DIR (or /output).
//
// Design notes from the brief: a concrete, lived-in anchor up front,
// a believable surface throughout, and a deadpan twist saved for the
// final clause. No alarm-clock, traffic, or plain oversleeping lines,
// and no repeats of past entries (wrong office, snoozed meeting).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Family =
  | "domestic-mishap"
  | "tech-betrayal"
  | "people-at-the-door"
  | "body-and-routine"
  | "building-and-street";

interface Candidate {
  line: string;
  family: Family;
  // Judge axes, each 1 (weak) to 5 (strong), in brief order.
  oneLine: number; // a single line someone would actually send
  believable: number; // a real person could have lived it this morning
  laugh: number; // punch arrives inside the line, no explanation
  tight: number; // no padding, backstory, or bolted-on explanation
  fresh: number; // dodges alarm / traffic / oversleeping standards
}

const candidates: Candidate[] = [
  // --- domestic mishaps: the home quietly sabotages the morning ---
  {
    line: "Sorry, I locked myself on the balcony watering plants and waved at the call through the glass.",
    family: "domestic-mishap",
    oneLine: 5, believable: 4, laugh: 5, tight: 5, fresh: 5,
  },
  {
    line: "Sorry, I stepped out for a delivery at 8:59, the door locked behind me, and I was in socks.",
    family: "domestic-mishap",
    oneLine: 5, believable: 5, laugh: 4, tight: 5, fresh: 5,
  },
  {
    line: "Sorry, I was locked in the bathroom because the handle chose 8:58 to retire.",
    family: "domestic-mishap",
    oneLine: 5, believable: 4, laugh: 4, tight: 5, fresh: 5,
  },
  {
    line: "Sorry, the washing machine flooded at 8:57 and I spent the call ankle-deep in my own laundry.",
    family: "domestic-mishap",
    oneLine: 5, believable: 4, laugh: 4, tight: 4, fresh: 5,
  },
  {
    line: "Sorry, I spilled coffee on my only clean shirt at 8:57 and had to choose between the call and decency.",
    family: "domestic-mishap",
    oneLine: 5, believable: 5, laugh: 4, tight: 3, fresh: 4,
  },
  {
    line: "Sorry, my smoke alarm needed a new battery at 8:58 and chose volume over timing.",
    family: "domestic-mishap",
    oneLine: 5, believable: 4, laugh: 4, tight: 5, fresh: 4,
  },

  // --- tech betrayals: devices with their own agenda ---
  {
    line: "Sorry, my laptop restarted at 8:59 to install updates it had been politely postponing for weeks.",
    family: "tech-betrayal",
    oneLine: 5, believable: 5, laugh: 4, tight: 4, fresh: 4,
  },
  {
    line: "Sorry, my headset paired with the TV at 9:00 and the news anchor attended in my place.",
    family: "tech-betrayal",
    oneLine: 5, believable: 3, laugh: 5, tight: 5, fresh: 5,
  },
  {
    line: "Sorry, I muted myself to sneeze at 8:59 and my laptop took that as a resignation.",
    family: "tech-betrayal",
    oneLine: 5, believable: 3, laugh: 5, tight: 5, fresh: 5,
  },
  {
    line: "Sorry, my phone updated in the shower and came back nine minutes later with new opinions.",
    family: "tech-betrayal",
    oneLine: 5, believable: 4, laugh: 4, tight: 4, fresh: 4,
  },
  {
    line: "Sorry, my calendar said 9 AM Pacific and my body, tragically, lives in Eastern.",
    family: "tech-betrayal",
    oneLine: 5, believable: 4, laugh: 4, tight: 5, fresh: 3,
  },

  // --- people at the door: humans, the original interruption ---
  {
    line: "Sorry, the plumber arrived at 8:58, shut off the water, and immediately needed me to hold a bucket.",
    family: "people-at-the-door",
    oneLine: 5, believable: 5, laugh: 4, tight: 4, fresh: 5,
  },
  {
    line: "Sorry, my neighbour knocked at 8:59 to return a parcel, then gave me the full history of our street.",
    family: "people-at-the-door",
    oneLine: 5, believable: 5, laugh: 4, tight: 3, fresh: 5,
  },
  {
    line: "Sorry, I was ready at 8:55, then my kid hid my laptop charger and negotiated its return.",
    family: "people-at-the-door",
    oneLine: 5, believable: 3, laugh: 5, tight: 5, fresh: 5,
  },
  {
    line: "Sorry, my kid's school called at 8:58 about a missing shoe that was, somehow, in the fridge.",
    family: "people-at-the-door",
    oneLine: 5, believable: 3, laugh: 5, tight: 5, fresh: 5,
  },
  {
    line: "Sorry, I was on hold with my bank from 8:40 and they finally answered at 9:01, naturally.",
    family: "people-at-the-door",
    oneLine: 5, believable: 5, laugh: 4, tight: 5, fresh: 4,
  },

  // --- body and routine: self-inflicted, honestly confessed ---
  {
    line: "Sorry, I was ready early, so I lay down for five minutes like a person who has never met himself.",
    family: "body-and-routine",
    oneLine: 5, believable: 5, laugh: 5, tight: 4, fresh: 3,
  },
  {
    line: "Sorry, I made coffee at 8:55, sat down proud of being early, and woke up holding a cold mug.",
    family: "body-and-routine",
    oneLine: 5, believable: 5, laugh: 5, tight: 5, fresh: 2,
  },
  {
    line: "Sorry, my dentist moved me to 8:30 and half my face was still numb and unpresentable at nine.",
    family: "body-and-routine",
    oneLine: 5, believable: 4, laugh: 3, tight: 4, fresh: 5,
  },
  {
    line: "Sorry, I put my phone on Do Not Disturb to focus and it focused me right past the call.",
    family: "body-and-routine",
    oneLine: 5, believable: 4, laugh: 4, tight: 5, fresh: 3,
  },

  // --- building and street: shared spaces, shared chaos ---
  {
    line: "Sorry, the lift stopped between floors at 8:56; I had one bar of signal and absolutely no exit.",
    family: "building-and-street",
    oneLine: 5, believable: 4, laugh: 4, tight: 4, fresh: 5,
  },
  {
    line: "Sorry, my building's fire-alarm test ran 8:57 to 9:12, so I took the stairs and my dignity with me.",
    family: "building-and-street",
    oneLine: 5, believable: 4, laugh: 4, tight: 3, fresh: 5,
  },
  {
    line: "Sorry, the dog escaped at 8:57 and I chased him past three neighbours in my meeting shirt.",
    family: "building-and-street",
    oneLine: 5, believable: 5, laugh: 4, tight: 4, fresh: 5,
  },
  {
    line: "Sorry, my cat sat on my laptop at 8:58 and somehow joined a different meeting as host.",
    family: "building-and-street",
    oneLine: 5, believable: 3, laugh: 5, tight: 4, fresh: 5,
  },
];

// Weighted total following the judge's priority order: the first three
// axes decide most comparisons, tightness and freshness break the rest.
function score(c: Candidate): number {
  return c.oneLine * 3 + c.believable * 3 + c.laugh * 3 + c.tight * 2 + c.fresh * 2;
}

// Head-to-head: higher total wins; ties fall to the earlier judge axis
// where the two lines differ (laugh first, then believability, then
// freshness), mirroring "first criterion where they differ decides".
function beats(a: Candidate, b: Candidate): boolean {
  if (score(a) !== score(b)) return score(a) > score(b);
  if (a.laugh !== b.laugh) return a.laugh > b.laugh;
  if (a.believable !== b.believable) return a.believable > b.believable;
  if (a.fresh !== b.fresh) return a.fresh > b.fresh;
  return a.line.length < b.line.length;
}

const families = new Set(candidates.map((c) => c.family));
if (candidates.length < 20) throw new Error("need at least 20 candidates");
if (families.size < 4) throw new Error("need at least 4 families");

// Rank, take the top five, and run a round-robin pairwise tournament.
const ranked = [...candidates].sort((a, b) =>
  beats(a, b) ? -1 : beats(b, a) ? 1 : 0,
);
const topFive = ranked.slice(0, 5);

let champion = topFive[0];
let championWins = -1;
for (const contender of topFive) {
  const wins = topFive.filter(
    (other) => other !== contender && beats(contender, other),
  ).length;
  if (wins > championWins) {
    champion = contender;
    championWins = wins;
  }
}

// Compress the champion three ways. Each version must keep the anchor
// (balcony, plants), the occasion (the call), and the final-clause
// image (waving through the glass); the shortest intact one wins.
const compressions: string[] = [
  champion.line,
  "Sorry — locked myself on the balcony watering plants, waving at the call through the glass.",
  "Sorry, locked on my balcony watering plants, I waved at the 9 AM call through the glass.",
];

const anchorWords = ["balcony", "plants", "call", "glass"];
function intact(line: string): boolean {
  const lower = line.toLowerCase();
  return (
    !line.includes("\n") &&
    line.length >= 75 &&
    line.length <= 110 &&
    lower.startsWith("sorry") &&
    // The deadpan twist must survive compression, in the last clause.
    /wav(ed|ing) at the .*call through the glass\.$/.test(lower) &&
    anchorWords.every((word) => lower.includes(word))
  );
}

const finalists = compressions.filter(intact);
if (finalists.length === 0) throw new Error("no intact compression");
const entry = [...finalists].sort((a, b) => a.length - b.length)[0];

// Gate: UTF-8 text, 1-120 characters, not only whitespace, one line.
if (entry.trim().length === 0 || entry.length > 120 || entry.includes("\n")) {
  throw new Error(`gate failed for entry of ${entry.length} chars`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(`candidates: ${candidates.length} across ${families.size} families`);
console.log(`champion wins: ${championWins}/${topFive.length - 1} in top-five tournament`);
console.log(`entry (${entry.length} chars): ${entry}`);
