# Bitcoin Next Friday: One Number, One Reason

[![make.fun competition](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![make.fun rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Richat1801/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![make.fun reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Richat1801/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

[![make.fun](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/c/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![Node](https://img.shields.io/badge/node-stdlib%20only-339933)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Entry for the make.fun bounty **Bitcoin Next Friday: One Number, One Reason**
($10 prize, deadline 2026-12-16T00:01Z): one line, one exact Bitcoin USD
price for next Friday (Dec 18, 2026), one concrete reason.

## The call

> Bitcoin closes Friday, Dec 18 at $48,750: U.S. spot ETFs snapped a
> six-week outflow streak with $571M of inflows, a bid that absorbs
> post-Fed-hike selling.

## How the number was built

`main.ts` is a small deterministic scenario model (Node standard library
only, no network, no randomness). Inputs read on Sun 2026-12-13:

- **Spot anchor** — BTC ≈ $47,713 on 2026-12-13 00:56 UTC (Finnhub,
  Binance BTC/USDT), +1.08% on the day and roughly +11% over seven days,
  after a rejection near $51,081 on Wed Dec 9.
- **Macro** — the Fed hiked 25bp on Dec 9 to 4.00%–4.25% and lifted its
  end-2027 median dot to 4.6%; no FOMC sits before Friday Dec 18 (next
  meeting Jan 26–27, 2027), so flows set the week.
- **Flows** — U.S. spot BTC ETFs took in $570.9M last week, snapping a
  six-week outflow streak that had drained about $7.78B, despite $238M
  leaving Thu/Fri (The Block / SoSoValue, Dec 12).
- **Positioning** — extreme-fear sentiment and net-short CFTC futures
  into early December, so the marginal surprise skews to a squeeze.

Four weighted scenarios (flow reversal holds, range under the rejection,
outflows resume, short squeeze) give a +2.146% probability-weighted
drift off spot, rounded to a checkable $50 tick: **$48,750**. Candidate
lines are then scored in code against the published judge criteria (one
exact dated number, one concrete market reason, clarity, signal over
hype, 160-character gate) and the winner is written to
`/output/entry.txt`.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Output is byte-identical across runs.

## License

MIT — see [LICENSE](LICENSE).
