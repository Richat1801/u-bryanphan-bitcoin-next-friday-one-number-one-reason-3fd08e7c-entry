// Bitcoin Next Friday: One Number, One Reason
// Deterministic forecast model. Inputs are the live prints read on
// Sun 2026-12-13 (see README for sources); no network, no randomness.
//
// Spot anchor: BTC ~$47,713 on 2026-12-13 00:56 UTC (Finnhub, Binance
// BTC/USDT), +1.08% on the day, roughly +11% over seven days, after a
// rejection near $51,081 on Wed Dec 9 when the Fed hiked 25bp to
// 4.00%-4.25% and lifted its end-2027 median dot to 4.6%.
// Flow anchor: U.S. spot BTC ETFs took in $570.9M last week, snapping a
// six-week outflow streak that had drained about $7.78B, even though
// Thu/Fri saw $238M leave again (The Block / SoSoValue, Dec 12).
// Positioning anchor: sentiment at extreme fear and CFTC futures net
// short into early December, so the marginal surprise is a squeeze,
// not fresh capitulation. No FOMC sits between now and Friday Dec 18
// (next meeting Jan 26-27, 2027), so flows, not the Fed, set the week.

import { mkdirSync, writeFileSync } from "node:fs";

const SPOT = 47713; // USD, 2026-12-13 print above
const LIMIT = 160; // kit gate: /output/entry.txt is 1..160 characters

// Scenario table for Friday Dec 18. Each scenario is a weekly drift off
// spot with a probability; the call is the probability-weighted drift,
// then rounded to a checkable $50 tick a trader could actually quote.
interface Scenario {
  name: string;
  driftPct: number;
  weight: number;
  note: string;
}

const SCENARIOS: Scenario[] = [
  {
    name: "flow reversal holds",
    driftPct: 4.2,
    weight: 0.38,
    note: "ETF bid that snapped the six-week outflow streak keeps absorbing post-hike selling; price reclaims toward the $50.5k pivot but stalls below the $51k rejection.",
  },
  {
    name: "range under the rejection",
    driftPct: 1.1,
    weight: 0.3,
    note: "Hawkish 2027 dots cap rallies, extreme-fear positioning floors dips; BTC chops between roughly $46k support and $50k supply.",
  },
  {
    name: "outflows resume",
    driftPct: -3.4,
    weight: 0.2,
    note: "Thu/Fri's $238M of ETF outflows was the tell, not noise; the streak resumes and BTC retests the mid-$45k area.",
  },
  {
    name: "short squeeze",
    driftPct: 7.5,
    weight: 0.12,
    note: "Net-short futures plus extreme fear unwind through $51k if ETF inflows print green again early in the week.",
  },
];

function weightedDrift(scenarios: Scenario[]): number {
  const totalWeight = scenarios.reduce((sum, s) => sum + s.weight, 0);
  if (Math.abs(totalWeight - 1) > 1e-9) {
    throw new Error(`scenario weights must sum to 1, got ${totalWeight}`);
  }
  return scenarios.reduce((sum, s) => sum + s.driftPct * s.weight, 0);
}

function roundToTick(price: number, tick: number): number {
  return Math.round(price / tick) * tick;
}

function formatUsd(price: number): string {
  return "$" + price.toLocaleString("en-US");
}

// Candidate lines, scored against the published judge criteria:
// one exact dated number, one concrete market reason, plain clarity,
// signal over hype, and the 160-character gate.
interface Candidate {
  line: string;
  exactNumber: number; // 0..3
  concreteReason: number; // 0..3
  clarity: number; // 0..2
  noHype: number; // 0..2
}

function buildCandidates(call: number): Candidate[] {
  const p = formatUsd(call);
  return [
    {
      // Revision: "$571M in, and that bid" read as shorthand; naming the
      // inflows and tying the bid straight to the selling it absorbs
      // keeps one concrete mechanism in plain English.
      // Trimmed "just" so line + trailing newline stays safely under
      // the 160-character gate however the scorer counts it.
      line: `Bitcoin closes Friday, Dec 18 at ${p}: U.S. spot ETFs snapped a six-week outflow streak with $571M of inflows, a bid that absorbs post-Fed-hike selling.`,
      exactNumber: 3,
      concreteReason: 3,
      clarity: 2,
      noHype: 2,
    },
    {
      line: `BTC Friday Dec 18: ${p}. Sentiment is washed out and shorts are crowded, so the path of least resistance is up.`,
      exactNumber: 3,
      concreteReason: 1,
      clarity: 2,
      noHype: 1,
    },
    {
      line: `Bitcoin ends next Friday near ${p} as the market digests the Fed hike and ETF flows stabilise.`,
      exactNumber: 1, // "near" softens the checkable number
      concreteReason: 2,
      clarity: 2,
      noHype: 2,
    },
    {
      line: `BTC to ${p} by Friday Dec 18 because momentum is back and buyers are stepping in aggressively.`,
      exactNumber: 3,
      concreteReason: 0, // mood, not a market mechanism
      clarity: 1,
      noHype: 0,
    },
  ];
}

function score(c: Candidate): number {
  if (c.line.length < 1 || c.line.length > LIMIT) return -Infinity;
  if (c.line.includes("\n")) return -Infinity; // one line only
  return c.exactNumber * 3 + c.concreteReason * 3 + c.clarity + c.noHype;
}

function main(): void {
  const drift = weightedDrift(SCENARIOS);
  const rawCall = SPOT * (1 + drift / 100);
  const call = roundToTick(rawCall, 50);

  const ranked = buildCandidates(call)
    .map((c) => ({ c, s: score(c) }))
    .sort((a, b) => b.s - a.s || a.c.line.length - b.c.line.length);

  const winner = ranked[0].c.line;
  if (winner.length > LIMIT) {
    throw new Error(`entry is ${winner.length} chars, over the ${LIMIT} gate`);
  }

  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", winner + "\n", "utf8");
  } catch {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", winner + "\n", "utf8");
  }
  console.log(winner);
  console.log(
    `spot=${SPOT} weightedDrift=${drift.toFixed(3)}% raw=${rawCall.toFixed(2)} call=${call} chars=${winner.length}/${LIMIT}`,
  );
}

main();
