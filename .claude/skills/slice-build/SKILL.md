---
name: slice-build
description: >-
  Build, test and review an existing slice — the engineer's impact analysis with the
  DevOps view on the strategy, a human gate, the build locally with `npm run dev`,
  tests, then the reviewer, the security review against the slice's own requirements
  and the DevOps release readiness together, and the PM final review. Reports the
  verdicts and stops: deploying to dev (preview), and later to main (production), is
  the user's decision. Use after /slice-start has produced a spec that passes its
  Ready check.
argument-hint: "[slice-id, e.g. 007-pricing-page]"
---

# Build a slice

Slice: **$ARGUMENTS**

**Every approval is the user's. Nothing in this skill deploys.**

## 0. Preflight

Read `docs/slices/$ARGUMENTS/`: `01-product-brief.md`, `02-functional-spec.md`,
`01c-security-privacy-requirements.md`, `07-devops-inputs.md` §1–3, `01b-ux-design.md`
and the approved prototype in `prototype/`.

**Stop and tell the user** if any of these is true:

- the spec is missing, or its Ready check fails
- open questions block the first day of work
- `01c` is missing — security and privacy are specified before build, not after
- a `SEC`, `PRIV` or `OPS` item is neither traced to an acceptance criterion nor marked
  "not adopted" with the user's decision recorded
- the copy depends on claims, numbers, logos or testimonials nobody has supplied

Building against a soft spec is how a team ships the wrong thing on time.

## 1. Impact analysis and strategy — NO CODE YET

- Delegate to the **web-fullstack-engineer**: **impact analysis and strategy only, do
  not write code.** It writes `00-impact-analysis.md` — routes, layouts and shared
  components reached, every importer grepped, visitor-persona and SEO impact, a verdict
  on each of the seven non-functional dimensions, how each `SEC`, `PRIV` and `OPS` item
  will be met, and the proposed approach.
- Then delegate to the **web-devops-engineer**, §4 Strategy → `07`: config and header
  changes, new env vars per environment, dependency and third-party script risks, CI
  gates — and where it agrees or disagrees with the engineer.

## 2. HUMAN GATE — the strategy

`CLAUDE.md` §2 requires explicit approval before implementation. Show the user, in plain
English and under 15 lines:

- what will change, and which pages and visitor personas it reaches
- the recommended approach and the main trade-off
- any dimension marked **degrades**, and what is being done about it
- the consequences anticipated without being asked — URL changes and redirects, caching
  and revalidation, root-layout reach, new dependencies or third-party scripts
- **where DevOps and the engineer disagree — both views, plainly**
- any `OPS` recommendation still waiting for the user's decision

Then ask: **approve this approach, change it, or stop?** Wait for an answer.

**"Go ahead" here approves the implementation only. It does not approve deploying.**

## 3. Implement — locally only

Delegate to the **web-fullstack-engineer** to build it, checking with `npm run dev` and a
local production build. It writes code and `03-implementation-notes.md`, including the
seven dimensions re-assessed against the code actually written. **No push, and no deploy
commands.**

If it comes back with unresolved blockers, stop and surface them rather than pushing on
to tests.

## 4. Test

Delegate to the **web-test-automation-engineer**. It writes tests and `04-test-report.md`
covering every acceptance criterion, every `SEC`, `PRIV` and `OPS` item, and the journeys
against the approved prototype at phone and desktop widths. It runs the unit and
component tests, Playwright with axe against the production build, and Lighthouse
against the budget.

If the verdict is **Fail**, send the defects back to the engineer and repeat step 3.
Cap this loop at **two** rounds — then stop and bring the user in. A third automated
round usually means the spec is wrong, not the code.

## 5. Review round — run these three at the same time

- **web-technofunctional-reviewer** → `05-review.md`, including whether the built pages
  match the approved prototype and meet the NFR budget.
- **web-security-privacy-engineer**, review → `06-security-review.md`, marking every
  `SEC` and `PRIV` requirement from `01c` met / partial / not met.
- **web-devops-engineer**, §5 Release readiness → `07`: rollout from local to dev
  (preview) to main (production), env vars needed in each environment, the deploy steps
  **marked for the user to approve**, checks to run after deploying, rollback, and
  monitoring.

They use different lenses and none waits on another. **A Blocker from any of the three
blocks the slice.**

- **BLOCK** → fix the blockers — back to step 1 if the strategy changes, otherwise step 3
  — then re-review. Same two-round cap.
- **SHIP WITH FIXES** → do the fixes, then re-review.
- **SHIP** → done. Ready to present — not permission to deploy.

## 5c. PM final review — before the final go-ahead

Run this once all three reviews say SHIP, or once their fixes are re-reviewed. Run it
again if a later fix changes what a visitor sees or does.

- Delegate to the **web-product-manager**, final-review mode, giving it the slice id.
  It writes `05p-pm-final-review.md`:
  - every visitor persona's needs: met, partly met or not met, with evidence
  - whether the brief's conversion goal is served, and whether the spec and every
    recorded user decision were followed
  - the scenarios nothing covered, under three headings: **cross-page impact**,
    **persona usage bias** and **persona psychology**
  - a verdict
- A "not met" persona need or a "not ready" verdict goes to the user at the top of
  the report. It does not go quietly back to the engineer. The user decides whether to
  fix it, ticket it or accept it.
- The PM recommends. The go-ahead is the user's.

## 6. Report back — and stop

In plain language, under 25 lines:

- any defect that looks like a privacy or security exposure, **at the top** — lead data
  in a log or public response, a secret in the client bundle, tags firing without
  required consent, or form submissions silently lost are stop-the-line findings
- the three verdicts — reviewer, security, DevOps — each with its one-sentence reason
- the PM final review: persona needs not met, spec differences, and the uncovered
  scenarios (cross-page, usage bias, psychology) with what the PM recommends
- what was built, whether it matches the approved prototype, and what the reviewer
  recommends deleting
- NFR results against the budget — measured numbers (Lighthouse, Core Web Vitals
  proxies, route JS, axe), not adjectives
- `SEC` and `PRIV` requirements met vs still open, and any residual risk that needs a
  named human to accept it
- the release plan in brief: rollout steps, rollback, and what to watch after deploying
- what is not automated and still needs a human to check
- the seven non-functional dimensions, **before vs. after**

Then **stop.** Deploying is the user's decision, and it happens in stages
(`CLAUDE.md` §1): push to **dev** (preview) only when the user says so; push to **main**
(production) only when the user says so after checking on dev. The checklist runs
**before `git commit`**. Never run `git push`, a deploy CLI, or change hosting env vars,
domains or DNS on your own initiative.

Never soften a BLOCK. Never report a test run that did not happen.
