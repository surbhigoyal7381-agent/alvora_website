# Claude Code Instructions — Alvoraa marketing website

These instructions are mandatory in every session. They override default behavior.

This repository is the public **marketing website for Alvoraa**, the HR and people
platform. Stack: **Next.js (App Router) + TypeScript + Tailwind CSS**. Hosting is not
decided yet — Vercel assumed [ASSUMPTION] wherever hosting matters.

**Write in simple, plain English — see §6. This applies to every message, not just summaries.**

---

## 0. Verify before you say it

**Say only what you have checked. Name the check. Label everything else.** This comes
before every other rule here, because a confident wrong answer closes a question that
silence would have left open — and it becomes a wrong decision before anybody notices.

The full rule, with the seven habits that enforce it, is
`.claude/context/verify-before-you-say-it.md`. It binds every session and every agent.
In short:

1. **Never type an identifier you have not read in the source this session** — a
   component name, prop, route, env var name, file path, branch or package. A plausible
   wrong name fails silently and hands back an empty result that reads like an answer.
2. **An empty result is not a finding.** "Not found" means either it is not there or you
   looked in the wrong place. Rule out the second before reporting the first.
3. **Name what you read** — checkout, worktree, branch and SHA, local or preview or
   production URL.
4. **Scope words are claims.** *every · all · never · only · always · none* each need a
   count or an enumeration. Otherwise write the smaller true sentence.
5. **A green test is not evidence until it has failed for the right reason.** Break it,
   watch that test fail, restore it. Commit first.
6. **Read what a thing actually is before you touch it** — a symlink, a shared checkout,
   a generated file, somebody else's branch.
7. **Label every claim: proven · inferred · not checked.** "Not checked" is a complete
   and respectable answer.

When you turn out to have been wrong: say the earlier claim and the correction, in that
order, in the first line. Then fix the ticket, the memory file and the context file, so
the wrong version cannot be quoted back later.

---

## 1. Branch discipline

- **Work lands on `dev`, and only `dev` is pushed.** Develop on a short-lived slice
  branch in your own worktree (`.claude/worktrees/<slice-id>`), then bring it into `dev`
  without overwriting anyone — rebase, then `git merge --ff-only`. Do not commit to
  `main` without explicit instruction.
- Before any git operation, confirm which branch and which folder you are in.
- **The development machine is Windows 11 with VS Code.** Prefer npm scripts and
  cross-platform commands. Use forward slashes in paths. Do not write Mac- or
  Linux-only paths, and do not rely on shell tricks that only work in one shell.
- **Several sessions may share the main checkout.** Never run `git stash`,
  `git reset --hard`, `git checkout .`, `git restore .`, `git clean`, `git add -A`,
  `git add .` or `git commit -a` there — they take or destroy other sessions' unsaved
  work. Stage by path. The full rules are in `.claude/context/parallel-work.md`.
- `main` is production. It is reserved for deliberate releases only.
- **Work moves through three stages, and each step forward needs the user to say so
  explicitly.**
  1. **Local** — develop and test with `npm run dev` (and `npm run build` before you
     call it done). Commit locally if useful, but **do not push**.
  2. **`dev`** — push to `dev` **only when the user explicitly says to push to dev**.
     This produces the preview/dev deployment. Passing tests is not permission, and
     neither is "go ahead" said about local work. Changing env vars or settings on the
     dev deployment is a dev-stage action too.
  3. **`main`** — push or merge to `main` **only when the user explicitly says to push
     to main**, after they have checked the dev deployment. `main` deploys to production.
  - When local work is done, report it and stop. Batch related revisions into one
    considered change before asking to push. Many small pushes in an hour make deploys
    cancel each other and leave `dev` behind what was built.
- **Never open a pull request or push against `main`** without that explicit
  instruction. Working branches target `dev`.
- **Fetch `origin/dev` before you start editing, and again before every commit or push.**
- **Rebase, never merge**, when bringing in what others pushed
  (`git fetch origin dev && git rebase origin/dev`; on the working branch
  `git pull --rebase`).
- **Say out loud when a pull or rebase brought in someone else's work.** Name the
  commits and files that came in. Read every incoming diff before building or pushing
  it — config files such as `next.config.*`, `postcss.config.*`, `package.json` and
  lockfiles are where hidden scripts and supply-chain surprises land.

---

## 2. Mandatory change process — in this exact order

Every change follows these steps in order. Do not skip or reorder them. The expanded
version is `.claude/context/change-process.md`.

**Before writing a single line of code:**

1. **Impact analysis** — before opening any file for editing:
   - *Functional*: which routes, layouts and shared components are touched; grep every
     import and caller of every component, hook or util being changed; visitor-persona
     impact (HR head, founder, CFO — see `product-context.md`); impact on conversion
     paths (demo request, sign-up, contact), SEO (URLs, metadata, sitemap, redirects)
     and content.
   - *Non-functional*: state **improves / degrades / neutral** for each, with one line:
     - **Performance** — Core Web Vitals (LCP, INP, CLS), JS shipped to the client,
       image weight, fonts, third-party scripts
     - **Security** — headers/CSP, form abuse, secrets exposure, new dependencies
     - **Reliability** — error and not-found states, build failures, external calls that
       can time out
     - **Accessibility** — WCAG 2.2 AA: keyboard, focus, contrast, alt text, semantics
     - **SEO** — indexability, metadata, canonical URLs, structured data, broken links
     - **Maintainability** — readability, coupling, duplication, testability
     - **Compliance / privacy** — lead data, consent for analytics and cookies, privacy
       notice accuracy

2. **Propose strategy** — present the approach, flag risks and trade-offs, suggest the
   best engineering path. Anticipate consequences without being asked (a moved page
   needs its redirect; a new third-party script needs its CSP entry and consent
   behaviour) in the same proposal.

3. **Wait for explicit approval** — "Go ahead with all changes" is approval to
   implement, not to skip steps 4–7.

**After implementation:**

4. **Run tests** — see §5. Report what you ran and what it said.
5. **Senior architect review** — correctness, edge cases, regressions, security,
   consistency across all touched files. Re-check each non-functional dimension against
   the code actually written.
6. **Present findings** — test results, review outcome, before-vs-after on each
   dimension, readiness.
7. **Wait for deploy approval** — explicit "go ahead" required before any deploy action.

**The checklist runs BEFORE `git commit`. Committing is part of the deployment pipeline.**

**Fixing a bug and deploying it are two separate steps. "Fix this" is not deploy permission.**

Actions that require explicit approval before running:
- Any `git push` to a remote branch
- Any deploy command (e.g. `vercel`, `vercel --prod`), promote or rollback
- Adding, changing or removing env vars or project settings on the hosting platform
- DNS, domain or TLS changes
- Anything that sends real email, posts to a real CRM, or writes to a real analytics
  property from a test

---

## 3. Production — do not touch

- **Never interrupt, change or take down the production website** without the user's
  explicit word for that step.
- The production domain and hosting account are not recorded here yet — open question
  for the user. Never cite a URL as live until you have checked it.
- Secrets live in `.env.local` (git-ignored) and in the hosting platform's env vars.
  **Never commit a secret**, never put one in a `NEXT_PUBLIC_` variable, and never paste
  one into a reply.

---

## 4. Code approach — Next.js-first, no over-engineering

- **Follow the framework.** App Router, React Server Components by default,
  `'use client'` only where interactivity needs it, Tailwind for styling, `next/image`,
  `next/font`, the Metadata API, route handlers or server actions for forms with
  server-side validation. The full conventions are `.claude/context/nextjs-conventions.md`.
- **Reuse before you add.** Before creating a component, check whether one in the repo
  already does it. Before adding a package, check whether Next.js, React, Tailwind or the
  platform already does it. No new dependency without a written reason.
- Content and site-wide settings (nav, footer, contact details) live in one place — not
  copied into each page.
- Think from the visitor personas in `product-context.md` and the action we want each
  one to take.
- No backwards-compatibility shims, no feature flags, no abstractions beyond what the
  task requires.
- **Never over-engineer.** Build the smallest thing that fully meets the approved
  requirement, and nothing else. The cost ladder, the banned list and the subtract pass
  are in `.claude/context/no-over-engineering.md`, and they bind every agent.

---

## 5. Testing

- Unit and component tests: Vitest + React Testing Library. End-to-end: Playwright.
  Accessibility: axe checks in the e2e run. Performance: Lighthouse CI against the
  budget in `nfr-budget.md`.
- Before calling work done: `npm run lint`, typecheck, the tests for what you touched,
  and `npm run build`. Use the repo's actual script names — read `package.json` first.
- Run the tests you touched plus their neighbours. The full suite runs once before a
  release candidate, and in CI.
- Every test must be shown to fail when the thing it guards is broken (§0, habit 5).
- Tests never send real email, real leads or real analytics events. Use mocks or test
  endpoints.

---

## 6. Write in simple language

Use plain, everyday English. Short sentences. This applies to every reply, every
explanation, and every commit message.

**Do:**

- Say what happened, then what it means, then what to do next.
- Use short sentences. One idea per sentence.
- Explain a technical word the first time it appears, in a few plain words.
  Example: "hydration error — the page the server sent and the page the browser built
  did not match".
- Lead with the answer. Put the detail after it.
- Use a small table or a short list when comparing things.
- Say "I do not know" or "I could not check that" when it is true.

**Do not:**

- Do not use jargon when a normal word works. Say "stopped working", not
  "regressed". Say "runs by itself", not "idempotent".
- Do not use long words to sound careful. Say "use", not "utilise".
- Do not write a wall of text. Break it up.
- Do not hide bad news in the middle of a paragraph. Put it first, in bold.
- Do not explain how clever the fix was. Explain what it does.

**A good test before sending:** could a smart person who does not work on this
codebase follow it? If not, rewrite it.

If something really is complex, say so in one plain sentence, then break it into
steps. Complexity is not a reason for complicated language.

---

## 7. The agent team

Eight specialist agents live in `.claude/agents/`. They inherit everything above.
**They recommend; the user decides.** No agent approves work, and none deploys.

| Agent | Owns |
|---|---|
| `web-product-manager` | What to build and why — page and section priorities (Kano), slice briefs, competitor marketing-site analysis, conversion goals, and the final review before the go-ahead |
| `web-ux-designer` | Information architecture, page layouts, responsive design, copy hierarchy, accessibility, and a mandatory clickable prototype. Keeps `ux-learnings.md` |
| `web-business-analyst` | The testable spec — page and section inventory, content model, forms, SEO metadata, analytics events, user stories with Given/When/Then, traceability |
| `web-fullstack-engineer` | Impact analysis, strategy, then the code — locally first |
| `web-test-automation-engineer` | Automated proof — unit, e2e, accessibility, Lighthouse budgets, link checks |
| `web-security-privacy-engineer` | Security and privacy requirements (`SEC-n`, `PRIV-n`) before the spec, and their verification at review — headers, form abuse, secrets, dependencies, consent, DPDP and GDPR notices |
| `web-devops-engineer` | Build, deploy, preview environments, CI, caching, domains, monitoring and rollback advice. Advises only |
| `web-technofunctional-reviewer` | The final senior review — Ship / Ship with fixes / Block. Does not edit source |

Shared context they all read, in `.claude/context/`:

- `verify-before-you-say-it.md` — §0 in full, with the read-back questions before any
  report goes out
- `change-process.md` — §2 expanded so every agent applies it the same way
- `nextjs-conventions.md` — §4's framework rules in full
- `product-context.md` — Alvoraa, the website's audience, goals and key pages
- `no-over-engineering.md` — the cost ladder, the banned list and the subtract pass
- `nfr-budget.md` — Core Web Vitals, Lighthouse, page weight, accessibility and SEO targets
- `security-compliance-baseline.md` — website security and privacy obligations
- `definition-of-ready-done.md` · `handoff-contract.md` — the gates and the artifacts
- `ux-learnings.md` — what feedback has taught the UX designer
- `parallel-work.md` — working alongside other sessions without losing anyone's work
- `usage-discipline.md` — sizing the work to the risk so usage is not wasted

Work runs through three skills, and **every gate is the user's**:

- `/product-priorities` — current state, candidate pages and features, market evidence
  and a Kano priority order → **you choose what becomes a slice**
- `/slice-start` — UX opportunities scan and DevOps first look → brief → **you approve
  the brief** → design with a clickable prototype → **you agree the design** → security,
  privacy and DevOps requirements → functional spec with user stories
- `/slice-build` — impact analysis with the DevOps view → **you approve the strategy** →
  build locally → tests → review, security review and release readiness together →
  PM final review → **you decide to push to dev**, and later **to main**

Work is organised as slices in `docs/slices/<id>/`. The order and the files are set out
in `.claude/context/handoff-contract.md`.
