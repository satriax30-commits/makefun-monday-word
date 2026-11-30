// One Word Monday — u-aldy998-one-word-monday-5ee29a92
//
// The whole contest turns on one choice: a single word that sums up a Monday.
// This program scores a shortlist of candidate words against the judge's five
// criteria (in the judge's own order) and writes the winner to /output/entry.txt.
//
// Judge criteria, most important first:
//   1. It is a single word or emoji about a Monday.
//   2. It lands a feeling a Monday really has, recognised at once.
//   3. It is fresh — not the first obvious word anyone would reach for.
//   4. It carries wit or warmth.
//   5. It works alone, with no explanation needed.
//
// Scoring: each criterion scored 0–5, weighted 5/4/3/2/1 in the judge's order.
// The shortlist is deliberately lateral — words borrowed from music, theatre,
// film, literature and weather — because the obvious Monday words (Monday,
// Coffee, Tired, Ugh, Blues, Grind, …) are the first words every hunter types,
// and identical bytes collapse to one leaderboard slot credited to the earliest
// submission. A word nobody else would type first is the only defence.
//
// Candidate notes:
// - Groundhog: the Groundhog Day idiom — reliving the same day, same alarm,
//   same commute, same meetings, forever. One concrete noun, instantly
//   recognised, witty, and nobody's first Monday word.
// - Sequel: Monday as the sequel nobody asked for. Witty, but "sequel" alone
//   leans on a joke format the reader must supply.
// - Dejavu: "I have lived this Monday before." Instant, but a common word
//   another hunter could plausibly reach for.
// - Overture: the opening movement of the week. Elegant, but Monday's feeling
//   is dread and repetition, not grandeur.
// - Encore: the weekend's encore nobody applauded for. Ironic, but an encore
//   is usually a good thing — the reader must do the ironic flip.
// - Reprise: a repeated passage; the week reprised. Musical, fresh, but the
//   Monday link needs a beat of thought.
// - Sisyphus: the boulder, up the hill again. Literary, very fresh, but less
//   instantly recognised than the film idiom.
// - Overcast: a grey Monday sky. Instant, but flat and weather-only, and a
//   plausible pick for someone else.
// - Simmer: the week simmering slowly. Warm, but vague about Monday itself.
// - Refrain: the bit that keeps coming back. Fresh, but more about a song
//   than about a day.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

interface Candidate {
  word: string;
  // Scores 0-5 on the judge's five criteria, in the judge's order.
  scores: [number, number, number, number, number];
  why: string;
}

// Weights follow the judge's criterion order: 5, 4, 3, 2, 1.
const WEIGHTS: [number, number, number, number, number] = [5, 4, 3, 2, 1];

const CANDIDATES: Candidate[] = [
  {
    word: "Groundhog",
    scores: [5, 5, 4, 4, 4],
    why: "Groundhog Day: the same day, relived. One concrete noun that says the alarm, the commute, the meetings — again, forever — and lands the moment you read it.",
  },
  {
    word: "Sequel",
    scores: [4, 4, 3, 4, 4],
    why: "Monday as the sequel nobody asked for. Witty, but the joke format has to be supplied by the reader.",
  },
  {
    word: "Dejavu",
    scores: [4, 5, 3, 4, 4],
    why: "I have lived this Monday before. Instant and witty, but a common word another hunter could plausibly type first.",
  },
  {
    word: "Overture",
    scores: [4, 3, 4, 3, 4],
    why: "The opening movement of the week. Elegant and fresh, but Monday's feeling is dread and repetition, not grandeur.",
  },
  {
    word: "Encore",
    scores: [4, 3, 3, 4, 3],
    why: "The weekend's encore nobody applauded for. Ironic, but an encore is usually a good thing, so the reader must flip it.",
  },
  {
    word: "Reprise",
    scores: [4, 3, 4, 3, 3],
    why: "A repeated passage; the week reprised. Musical and fresh, but the Monday link needs a beat of thought.",
  },
  {
    word: "Sisyphus",
    scores: [4, 4, 5, 3, 3],
    why: "The boulder, up the hill again. The freshest of the list, but literary — less instantly recognised than the film idiom.",
  },
  {
    word: "Overcast",
    scores: [4, 3, 2, 2, 4],
    why: "A grey Monday sky. Instant, but flat and weather-only, and a plausible pick for someone else.",
  },
  {
    word: "Simmer",
    scores: [3, 3, 3, 3, 3],
    why: "The week simmering slowly. Warm, but vague about Monday itself.",
  },
  {
    word: "Refrain",
    scores: [4, 3, 4, 2, 3],
    why: "The bit that keeps coming back. Fresh, but more about a song than about a day.",
  },
];

function totalScore(c: Candidate): number {
  let total = 0;
  for (let i = 0; i < 5; i++) {
    total += c.scores[i] * WEIGHTS[i];
  }
  return total;
}

function pickWinner(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  let bestScore = totalScore(best);
  for (let i = 1; i < candidates.length; i++) {
    const score = totalScore(candidates[i]);
    // Strictly greater wins; ties keep the earlier (higher-priority) candidate.
    if (score > bestScore) {
      best = candidates[i];
      bestScore = score;
    }
  }
  return best;
}

function main(): void {
  const winner = pickWinner(CANDIDATES);

  // Gate check, mirroring the sealed scorer: 1–16 UTF-8 characters,
  // not only whitespace, exactly one word (no spaces).
  const chars = [...winner.word];
  if (chars.length < 1 || chars.length > 16) {
    throw new Error(`winner out of gate range: ${chars.length} characters`);
  }
  if (winner.word.trim().length === 0 || /\s/.test(winner.word)) {
    throw new Error("winner is not a single word");
  }

  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  // No trailing newline: the entry is exactly the word, nothing else.
  writeFileSync(outPath, winner.word, "utf8");
  // Deterministic stdout note for the build log (not part of the entry).
  console.log(`picked: ${winner.word} (score ${totalScore(winner)})`);
}

main();
