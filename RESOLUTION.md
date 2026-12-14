Conflicts: `README.md`, `package.json`, `src/index.mjs`, `src/pricing.mjs`, and `test/pricing.test.mjs`.
`package.json` took `main`'s `2.0.0`; `README.md` and `src/index.mjs` kept both sides (`FEATURE` and `POLICY`, plus both rule notes).
`src/pricing.mjs` combined `main`'s `baseRateCents` and per-night tax with `feature/loyalty`'s pre-tax `loyaltyDiscountPercent` (defaulting to `0`).
`test/pricing.test.mjs` kept `main`'s updated `quote` contract (`baseRateCents`, `currency`) and updated the loyalty test to use `baseRateCents`.
Outside conflict markers: updated `test/report.test.mjs` (`deposit(10001)` `3000` -> `3001`) for `main`'s `Math.ceil` `roundCents`, and `src/stay.mjs` (`isSameDayTurnaround`) to use `toDay`.
