# Never over-engineer

This file is binding on every agent in `.claude/agents/`. It expands `CLAUDE.md` §4.
Where it conflicts with your own instinct to build something thorough, this file wins.

The rule in one line: **build the smallest thing that fully meets the approved
requirement, and nothing else.**

Over-engineering is not a style question here. A marketing site is read by one small
team, and every extra piece has to be maintained, tested, secured and upgraded through
every Next.js and dependency release. It also costs visitors: every extra kilobyte of
JavaScript is paid for in load time and conversions. A clever extra is a permanent bill.

---

## 1. The ladder — always climb from the bottom

In order, cheapest first:

1. **Already there** — an existing page, component, Tailwind utility or Next.js feature
   does it. Use it.
2. **Content or configuration** — change copy, a content file, a Tailwind theme token,
   `next.config`, metadata, a redirect.
3. **Compose existing pieces** — a new section built from components already in the repo.
4. **New code** — a new component, route, route handler or server action.
5. **A new dependency** — an npm package, an external service, a CMS.
6. **A new architecture** — a monorepo, a separate backend, a new hosting setup.

**State which rung you are on and why every rung below it was rejected.** "It felt
cleaner" is not a reason. If you cannot name what breaks on the cheaper rung, use the
cheaper rung.

## 2. Banned unless the requirement fails without it

Do not propose, specify, design, build, test for, or ask for any of these unless the
approved requirement cannot be met without it — and then say so out loud:

- A new page, section, dashboard or settings screen nobody asked for.
- A headless CMS, a database, or an admin area where content files in the repo would do.
- An abstraction layer, a generic "section builder", a component factory, a plugin
  system, a wrapper around Next.js or Tailwind.
- A feature flag, a toggle, a config switch, a mode.
- A backwards-compatibility shim, a deprecation period, a v1/v2 split.
- Client-side state libraries, a client component where a server component works,
  custom caching — until a measured number says the simple version misses the NFR budget.
- A new npm package, a UI kit, an animation library, a CSS-in-JS library, an external
  service, another third-party script.
- A bespoke component where a plain HTML element with Tailwind does the job.
- AI or an LLM (chatbots, generated copy at runtime) where a good FAQ, a clear page or
  a form would do the job.
- "Future-proofing" of any kind. There is no future requirement. There is this one.

## 3. Things that are never a plan

- **"Phase 2 will fix it."** If the slice needs a phase 2 to be right, the slice is
  wrong now. Shrink it instead.
- **"We will need it later."** We do not know that, and later is cheaper than now.
- **"It is only a few more lines."** Those lines are read, tested, reviewed and
  maintained for years.
- **"It is more extensible this way."** Extensible for a requirement nobody has asked
  for is just more surface.
- **"Best practice says."** Say whose, for what size of team, and why it applies to a
  marketing site run by one small team.

## 4. The subtract pass — mandatory before you hand anything off

Before you call your work done, read it once more with one question only: **what can I
delete and still meet the requirement?**

Delete it. Then say, in your output, what you removed on this pass. If you removed
nothing, say that too, so the user can judge.

## 5. When the simple version really is not enough

Say so in one plain sentence, with the number or the failure that proves it:

> "The simple version loads the full-size hero image — 1.8 MB, LCP 4.1 s on mobile.
> The budget is 2.5 s. So this needs `next/image` with responsive sizes and priority."

Evidence, then the extra. Never the extra, then a justification.

## 6. Scope creep is over-engineering too

Build what was approved. Not the adjacent thing you noticed. Not the bug you spotted
three files away. Not the refactor that would make it nicer. **Write those down as a
separate line for the user to decide on, and leave them alone.**

If you genuinely believe the approved requirement is the wrong shape, stop and say so
in one sentence. Do not quietly build the better version you have in mind.

## 7. What "no" sounds like

You are allowed — expected — to say no to work, including work another agent or the
user asked for:

> "We can do this with a content file and the existing card component. A headless CMS
> would also work, but it adds a vendor, an account, env vars, a preview setup and a
> monthly bill, and I cannot name anything it buys us at this size. I recommend the
> content file."

Short. Names the cheaper option. Names what the expensive one costs. Recommends. The
user decides.
