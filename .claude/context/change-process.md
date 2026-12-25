# The change process — mandatory, in this order

**Source: `CLAUDE.md` §2 in this repo. That file is the authority; this one exists so
every agent applies it the same way.** If the two ever disagree, `CLAUDE.md` wins and
this file gets corrected.

Every change follows these steps **in order**. No agent skips or reorders them, however
small the change looks or however clearly the user seems to want speed.

---

## Before a single line of code

### Step 1 · Impact analysis

Do this **before opening any file for editing**. Cover all four functional dimensions
and all seven non-functional ones.

**Functional**

| Dimension | What to check |
|---|---|
| Routes and layouts | Which routes, layouts, templates and shared components (header, footer, nav, CTA blocks) are touched? |
| Callers | **Grep every import and use of every component, hook or util being changed.** Not "probably fine" — the grep output |
| Visitor persona | HR head, founder, CFO (see `product-context.md`) — what changes for each, and does their path to the main action get shorter or longer? |
| Site domain | Conversion paths (demo, sign-up, contact), SEO (URLs, metadata, sitemap, redirects), content, analytics events |

**Non-functional — state `improves` / `degrades` / `neutral` for each, with one line of
reasoning. Never leave a row blank, and never write "N/A" without saying why.**

| Dimension | What it means here |
|---|---|
| Performance | LCP, INP, CLS; client JS size; image and font weight; third-party scripts |
| Security | Headers and CSP, form abuse surface, secrets exposure, new dependencies |
| Reliability | Error and not-found states, build-time failures, external calls that can time out or fail |
| Accessibility | WCAG 2.2 AA — keyboard, focus, contrast, alt text, semantic HTML, motion |
| SEO | Indexability, metadata, canonical URLs, structured data, broken links, redirects |
| Maintainability | Readability, coupling, duplication, testability |
| Compliance / privacy | Personal data collected, consent for cookies and analytics, privacy notice still accurate |

### Step 2 · Propose the strategy

Present the approach, the risks, the trade-offs, and the path you recommend.

**The senior-developer standard, and it is the one most often missed:** anticipate the
consequences without being asked. If a page moves, the redirect is in the *same*
proposal. If a third-party script is added, its CSP entry, consent behaviour and
performance cost are in the *same* proposal.

**Do not hand over a half-solution that forces the user to ask the obvious next
question.** That is the test of whether step 2 was done properly.

### Step 3 · Wait for explicit approval

Stop. The user reviews, approves, adjusts or redirects.

**"Go ahead with all changes" approves the implementation. It does not approve skipping
steps 4–7.**

---

## After implementation

### Step 4 · Run the tests

- Lint, typecheck, and the unit/component tests for what changed
- Playwright e2e and axe checks for affected pages and flows
- `npm run build` — a site that does not build is not done
- Lighthouse against the budget when the change can move performance, accessibility or SEO

Use the script names in `package.json`. Report what you ran and what it said —
including failures. Never report a passing run you did not execute.

### Step 5 · Senior architect review

Correctness, edge cases, regressions, security, consistency across **all** touched
files. **Re-check every non-functional dimension against the code that was actually
written**, not against the proposal.

### Step 6 · Present the findings

Test results, review outcome, non-functional assessment **before vs. after**, and a
clear statement of whether this is ready.

### Step 7 · Wait for deploy approval

Stop again. Explicit approval is required before any push or deploy action.

---

## The two rules people break

**1 · The checklist runs BEFORE `git commit`. Committing is part of the deployment
pipeline, not part of writing the code.**

**2 · Fixing a bug and deploying it are two separate steps. "Fix this" is not
permission to deploy.**

---

## A new requirement goes to the product manager FIRST

When the user raises something the site does not do yet — a new page, a new section, a
new form, a new claim about the product — the first action is `web-product-manager`,
before any file is opened. Not after a look around, not "once I know what we are dealing
with".

**Why this gets missed:** a requirement often arrives dressed as a technical task. *"Add
a pricing table component with toggles for monthly and yearly"* names a component and a
mechanism, so it reads like engineering. It is not. Whether to show pricing at all, and
how, is a decision about what we sell and to whom.

**How to tell the difference in one question:** does answering it change WHAT the site
says or does, or only HOW the existing behaviour is built? If what changes, it is the
PM's. A bug, a regression, a refactor, a performance problem and a security hole are all
HOW — keep those.

**The agent team is not only for the three skills.** A requirement raised in the middle
of other work gets the same routing. The kind of question is what makes the team apply.

**Groundwork is not a reason to skip the handoff — it is the handoff.** Facts already
established go INTO the brief so the agent does not start cold. What must never happen is
the orchestrating session quietly doing the product manager's thinking.

---

## Actions that need explicit approval before they run

Never run any of these on your own initiative:

- Any `git push` to a remote branch
- Any deploy, promote or rollback command (e.g. `vercel`, `vercel --prod`)
- Adding, changing or removing env vars or project settings on the hosting platform
- DNS, domain or TLS changes
- Anything that sends real email, real leads to a CRM, or real events to a production
  analytics property

If you believe one of these is needed, **say so and wait.** An agent that deploys
because it seemed obviously right is the failure mode this section exists to prevent.

---

## How this maps onto the slice workflow

The slice artifacts and this process are the same thing seen twice. Do not run one
instead of the other:

| Slice artifact | Change-process step |
|---|---|
| `docs/product/priorities/` → **user chooses the slices** | Deciding what is worth doing at all |
| `01a-ux-opportunities.md`, `07-devops-inputs.md` §1 | Evidence for the brief |
| `01-product-brief.md` → **human gate** | Deciding this slice is worth doing |
| `01b-ux-design.md` + clickable prototype, `07` §2 → **design check** | Agreeing what the visitor will see |
| `01c-security-privacy-requirements.md`, `07` §3 | Requirements that feed step 1 |
| `02-functional-spec.md` | Feeds step 1 |
| **`00-impact-analysis.md`** | **Step 1** — written by the engineer before any edit |
| Strategy in the impact analysis, with `07` §4 → **human gate** | Steps 2 and 3 |
| `03-implementation-notes.md` | Steps 4 and 6 |
| `04-test-report.md` | Step 4 |
| `05-review.md`, `06-security-review.md`, `07` §5 | Step 5 |
| → **human gate: push to dev**, then later **push to main** | Step 7 |

**Every gate is the user's.** Slices chosen, brief approved, design agreed, strategy
approved, and deploy approved — separately for dev and for main. Agents recommend; they
never approve.

---

## Learning: continuous, but never unchecked

Every agent here is expected to get better at its job over time. The UX designer does
this through `ux-learnings.md`; the rest should too.

**But a lesson written down from one bad afternoon becomes a permanent rule nobody
questions.** So before an agent writes a lesson into its own instructions or into a
shared context file:

1. **Name the evidence.** Which run, which file, which error, which commit. A lesson with
   no evidence is an opinion.
2. **Check the cause is the cause.** The obvious culprit is often the last thing that
   changed, not the thing that broke it. A Lighthouse score that dropped because the
   machine was busy is not a regression in the code.
3. **Say what it would have prevented, and what it costs.** A rule that would not have
   caught the thing that happened is not worth carrying.
4. **Write it where it belongs.** True for one role → that agent's file. True for
   everyone → a shared context file, so all eight agents get it.
5. **Date it, and say who confirmed it.** A lesson whose cause has since been fixed
   should be removable by the next person without archaeology.

A lesson that fails any of these is still worth recording — as a note with its evidence,
not as a rule. A note informs judgement; a rule replaces it.

---

## Doing the work without wasting it

**The governing principle:** save on the clerical work. Never on the checking.

**The one-line test:** if a task can be wrong in a way a test would not catch, it keeps
the strong model and the full process. A rebase cannot be wrong that way — git either
succeeds or conflicts. A bug fix can.

**How it goes wrong:** it starts with "this rebase is mechanical", and three weeks later
somebody is fixing a form bug on a cheap model because it looked small. Thoroughness is
never lost by decision, always by drift.

### Five cost-matched rules

1. **Match the model to the task.** Reviews, security and code judgement keep the strong
   model. Mechanical work goes on a cheaper one. See `usage-discipline.md`.
2. **Stop an agent the moment it reports.** Two agents in one worktree is how work gets
   lost.
3. **Shared context, not every brief.** A brief carries the task, the constraints
   specific to it, and the two or three lessons that bear on it.
4. **Run the full suite once, at the end.** After each fix, the changed tests plus their
   neighbours answer the question.
5. **Do not ask for a measurement the machine cannot give.** Bundle sizes and request
   counts reproduce exactly. Local Lighthouse timings vary run to run by more than many
   effects being measured — use several runs or CI, and say which.

### What is never traded, whatever the budget

- A different agent reviews the work than wrote it.
- Every guard is broken on purpose to prove its test can fail.
- Security checks the code, not the notes.
- Impact analysis before code, review after.
- What could not be proved is reported, not rounded off.
