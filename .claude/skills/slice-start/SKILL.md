---
name: slice-start
description: >-
  Start a new website work slice — creates docs/slices/<id>/, runs the UX opportunities
  scan and the DevOps first look, the product manager's brief (competitor marketing-site
  analysis, Kano class, visitor-persona journeys), a human gate, the UX design with a
  clickable prototype, a design check, then the security, privacy and DevOps
  requirements and the business analyst's functional spec with user stories. Every
  approval is the user's. Use when beginning any new page, section, change or idea.
argument-hint: "[short description of the idea, page or problem]"
---

# Start a slice

The idea: **$ARGUMENTS**

Run these steps in order. Do not skip a gate. **Every decision is the user's** — agents
recommend, flag and write; they never approve.

## 1. Set up

- Read `.claude/context/product-context.md`. If it is still full of `TODO` placeholders,
  stop and tell the user to fill it in first.
- Read the latest review in `docs/product/priorities/`. Tell the user whether this idea is
  in it, and at what rank. If it is not there, say so — it does not block, but the user
  should know.
- Look at `docs/slices/` for the highest existing number and pick the next one. Slice id =
  `NNN-short-kebab-name`. Create `docs/slices/<slice-id>/`.

## 2. First look — run these two at the same time

- **web-ux-designer**, opportunities-scan mode → `01a-ux-opportunities.md`: current pages,
  how competitors' whole marketing sites handle it, and persona-by-persona ideas for the
  visitor journey.
- **web-devops-engineer**, §1 Brief → `07-devops-inputs.md`: what this would add to build
  and run (new services, third-party scripts, form backend, env vars), rough run cost,
  red flags.

## 3. Product brief

Delegate to the **web-product-manager**, slice mode, with the slice id. It reads `01a` and
`07` §1 and writes `01-product-brief.md` — including the competitive analysis, the Kano
class and demand evidence, which visitor-persona journeys are in this slice, the
conversion goal, and the **visitor scenarios**: cross-page impact, visitor behaviour bias
and visitor psychology.

## 4. HUMAN GATE — the brief

Show the user, in your own words and under 15 lines:

- the job to be done, in the visitor's words
- the thin slice and what is deliberately out of scope
- the competitive headline, and what we will deliberately not copy
- the Kano class (**survey or proxy**) and the demand evidence
- the visitor-persona journeys in this slice, and those left for later
- the main visitor scenarios. Name the ones marked "ask" for the user to decide
- the WOW moment and the success measures (with the analytics events behind them)
- any DevOps red flag, the open questions and the kill criteria

Then ask plainly: **build this, change it, or drop it?** Wait for an answer.

## 5. Design and clickable prototype

Skip only for slices with no visible change (for example a headers-only or build-only
change), and say that you skipped it.

- Delegate to the **web-ux-designer**, design mode → `01b-ux-design.md` and
  `docs/slices/<slice-id>/prototype/prototype-v1.html`. **A prototype is mandatory.**
- If the designer could not publish the prototype, **publish it yourself with the
  Artifact tool** and put the link in front of the user.
- Then delegate to the **web-devops-engineer**, §2 Design → `07`: page weight and LCP on
  a mid-range phone over 4G, images and video, static vs dynamic rendering and caching,
  third-party script cost, anything that must never be public.

## 6. HUMAN GATE — design check

Show the user, under 10 lines: **the prototype link**, the three biggest design decisions,
the DevOps §2 notes, and anything marked `⚠ DECISION`.

Ask plainly: **go with this design, change it, or drop it?** Wait for an answer.

- Every point of feedback is logged by the designer in `.claude/context/ux-learnings.md`.
- Changes produce `prototype-v2.html` — republish so the user sees the new version.
- After two rounds without agreement, stop and ask the user to choose between the options.

## 7. Requirements — run these two at the same time

- **web-security-privacy-engineer**, requirements → `01c-security-privacy-requirements.md`:
  threat model (form abuse, spam, injected scripts, leaked secrets), data inventory for
  every form field, cookie and analytics event, third-party scripts, notice and consent
  needs, and numbered `SEC` and `PRIV` requirements.
- **web-devops-engineer**, §3 Requirements → `07`: numbered `OPS` requirements — env vars
  and secrets, rendering and caching, redirects, rate limits, preview deployments,
  monitoring, rollback.

## 8. Functional spec and user stories

Delegate to the **web-business-analyst** with the slice id. It reads `01`, `01b` with the
prototype, `01c` and `07` §3, and writes `02-functional-spec.md` — the page and section
inventory, content model, forms, SEO metadata, analytics events, the epic, the user
stories, the acceptance criteria, and a traceability table that maps every brief line,
prototype section, `SEC`, `PRIV` and `OPS` item, and every **visitor scenario**, to an
acceptance criterion.

## 9. Report back

Summarise for the user in plain language:

- the gap analysis verdict — how much is content change or reuse, how much is new build,
  and what the analyst recommended dropping
- the number of user stories and their total points, and the number of acceptance criteria
- security and privacy requirements, and any not yet traced
- visitor scenarios: how many, how many have an AC, and any left out without the user's
  decision
- `OPS` recommendations **waiting for the user's decision**
- any ⚠ COMPLIANCE flags and who needs to decide them
- whether the Definition of Ready passes

If Ready fails, say so and name the missing pieces. Then tell them the next step is
`/slice-build <slice-id>`, which builds and tests on `npm run dev` locally; deploying to
preview/dev and later to production (`main`) each needs the user's explicit approval.
