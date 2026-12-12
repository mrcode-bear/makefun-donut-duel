# Build notes — Donut Duel: Recipes Go Head to Head

Slug: u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7
Bounty: https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7
Gate: 1 to 1000 characters; brief: exact ingredient amounts, step-by-step
method with times and temperatures, a topping or glaze, beginner-cookable.

Recipe: Brown Butter Vanilla Donuts (12) — enriched yeast dough
(500g flour, 240ml milk at 40°C, 7g yeast), knead 5 + 8 min, rise 60 min
at 24-26°C, roll 1.5cm, cut 8cm/3cm rings, rest 30 min, fry in 1L oil at
175°C for 60-75 sec per side, brown-butter vanilla glaze, set 10 min.

## How it was built
- Read the bounty requirements and the kit RULES.txt gate.
- Kept every amount, time, and temperature explicit so a beginner can
  actually cook it tonight, inside the 1000-character cap.
- Wrote main.ts (Node 22, no dependencies): it writes exactly that recipe,
  with no trailing newline, to /output/entry.txt.
- Tested locally with ./test.sh.

## Files
- main.ts, LICENSE (MIT), README.md (bounty template; owner mrcode-bear,
  referral code 72g0pjvz), .makefun/owner.json (linked wallet, public
  address only), test.sh, BUILD-NOTES.md.
