# UX learnings — the Alvoraa marketing website

**Owner:** `web-ux-designer` · **Started:** 7 Dec 2026
Read first by the UX designer on every run, and written to at the end of every run.
The rules for adding, promoting and retiring entries are in
`.claude/agents/web-ux-designer.md` → *The learning loop*.

**Status ladder:** `heard` → `applied` → `confirmed` → `principle` · or `retired`.
Nothing here holds personal data, passwords, real lead details or screenshots of
people. Evidence (competitor captures, test recordings) lives outside the repo, in a
folder the user names `[OPEN]`; the slice folder holds only notes and links.

> **Where these entries came from.** The site is new, so most entries below are carried
> over from the Alvoraa HR app's own UX learnings (Sep–Nov 2026), keeping only what
> transfers to a public marketing site. Carried-over entries are marked *(from the app)*.
> They start one rung lower than they held in the app until the same thing is seen on
> this site, except the user's standing rules, which hold as given.

---

## Principles — confirmed

Rules the user has stated, or that the evidence has settled. These override the
defaults in the agent file.

| # | Principle | Why | Source |
|---|---|---|---|
| P1 | Plain, everyday English on every page and in every document. No jargon the buyer would not say aloud. | The user's standing rule. | The user; app `CLAUDE.md` §6 |
| P2 | Benchmark competitors' **whole sites** — home, product, pricing, trust/security, demo form, the confirmation page and the email that follows — not just their hero sections. | The user corrected a narrow benchmark once *(from the app)*. | The user, 11 Sep 2026 |
| P3 | Build on the Alvoraa brand tokens (purple `#8B3A8E`, teal `#1882A5` and their scales). Do not invent a palette. | The brand's own system comes before a designer's taste. | `product-context.md` §3 |
| P4 | Measure phone layouts; do not eyeball them. Check width beyond the screen, tap targets, field text under 16 px (iOS zooms on focus), body text under 12 px. | Measuring found root causes looking missed *(from the app)*. | App mobile audit |
| P5 | Check the fact before calling it a design problem — read the content source, the product, or ask. | A "bug" in the app turned out to be true data with a bad label *(from the app)*. | Review 11 Sep 2026 |
| P6 | Every design run ends with a clickable prototype (static HTML + Tailwind in `docs/slices/<id>/prototype/`). No design check without one. | The user reviews by clicking, not by reading a document. | The user, 11 Sep 2026 |
| P7 | Visitor-persona journeys (founder on a phone, HR head on a laptop, security reviewer, CFO) come **before** the brief, in the opportunities scan. | The PM needs UX evidence to shape the slice, not a design after it is fixed *(adapted from the app)*. | The user, 11 Sep 2026 |

---

## Patterns — applied, not yet tested on this site

Carried over because they apply to any public page. Promote to `confirmed` only after
the user agrees, a test with real visitors shows it, or it is seen again here.

| Pattern | What it solves | Origin | Status |
|---|---|---|---|
| **State in words beside the colour** on every badge, chip and message | Sunlight, cheap panels and colour blindness destroy colour differences | *(from the app)* | heard |
| **No action button where no action would work** | A button that fails teaches a visitor the site is broken | *(from the app)* | heard |
| **Submit is never greyed.** Pressing it with a missing field moves focus to the first error and says what to do | A greyed button does not say why; a visitor gives up | *(from the app: "Agree never greyed")* | heard |
| **Consent tick is the whole row, never pre-ticked**, and the notice sits next to it, not behind a link only | A small box after a wall of text gets missed or resented | *(from the app)* | heard |
| **Sample tag on every invented number, name or logo** in a prototype | Keeps a prototype honest; stops placeholder proof becoming "real" | *(from the app)* | heard |
| **One component, shown in every place the idea appears** (one pricing card, one CTA block, one testimonial card) | Two versions of one thing drift and get questioned | *(from the app)* | heard |
| **One idea, one name** across the whole site ("Book a demo", not also "Request demo" and "Talk to sales") | Three names for one action read as three different actions | *(from the app; seen three times there)* | heard |
| **Every loading state has an end**: plain words and "Try again" after a timeout | A spinner that never stops reads as a dead site | *(from the app)* | heard |
| **A timeout does not mean "nothing was sent"**: say "it may have gone through", and do not let a retry create a duplicate lead | The server may have saved it and lost the reply | *(from the app)* | heard |
| **The photo or video is a button; hover is a shortcut on top of it** | Hover reaches neither a phone nor a keyboard | *(from the app)* | heard |
| **The fallback lives under the image**, not instead of it (blurred placeholder, reserved size) | Gives loading, failed and print states for free, and no layout shift | *(from the app)* | heard |
| **Explain before you ask**: say why at the moment a field or permission is needed | A request out of nowhere gets refused | *(from the app)* | heard |
| **Make the safe direction cheap and the risky direction deliberate** (reject cookies in one click, same weight as accept) | Also a legal requirement for consent | *(from the app)* | heard |
| **A figure carries its date and its source** ("40% fewer chase emails — DTC, Q3 2026") | A number with no date or source is not believed, and may not be true now | *(from the app: "data up to")* | heard |

---

## Anti-patterns to check every design against

Seen on real screens in the app, and just as likely on a marketing site.

| Anti-pattern | How it shows up on a website |
|---|---|
| One idea under two or three names | CTA wording, plan names, product module names differing between pages |
| Icon-only navigation | A hamburger with no label on desktop; social icons as the only contact route |
| Red for an ordinary number | Red used decoratively near prices or stats, reading as a warning |
| A raw failure shown to a visitor | "Error 500" or a stack message after the form; a blank page instead of a 404 |
| Two buttons of equal weight for one decision | "Book a demo" and "Start free trial" side by side with no stated difference |
| A visual reorder with no DOM reorder (`order:` in CSS) | Tab order no longer matches what the eye sees, on phone layouts especially |
| A `<label>` nested inside another `<label>` | Consent and marketing checkboxes in one wrapper |
| A clickable box that is not a button or link | Whole cards with `onClick` on a `<div>`; unreachable by keyboard |
| A drawer or modal with no `role="dialog"`, no Escape, no focus move | Mobile menus and video lightboxes |
| A link out that lands somewhere off-brand with no way back | The app's login page, a third-party scheduler, a PDF |
| Desktop layout rules leaking onto the phone | Fixed widths, `white-space: nowrap` on headlines |
| A success message written into an unrelated place | Form success shown at the top of the page while the visitor is at the bottom |

---

## Checklist additions

Items learned the hard way. Add these to the standard pre-handoff check.

- [ ] Test at **360 px** and at **200% text** as two separate devices. 200% finds fixed
      widths, `nowrap` and unbreakable long words that 360 px never shows.
- [ ] A measured pass finds **overflow**; only looking finds **overlap**. Do both.
- [ ] Measure the **off-screen** parts too: the mobile menu hidden by a transform, the
      cookie banner, the sticky header at 200%.
- [ ] Apply the right target rule per device: **24 px** is WCAG 2.2 AA; **44 px** for
      primary actions on touch. Text links inside a sentence are targets too.
- [ ] **Test the keyboard, not only the mouse**: Tab through the whole page, open and
      close the menu and any modal, submit the form with errors, check
      `document.activeElement` after each.
- [ ] **A colour-token swap needs its foreground named too.** Check white text on brand
      purple and on teal, in light and dark mode, with a contrast checker.
- [ ] Put the **longest real copy** into the prototype, and screenshot it full-page. A
      design that works with a four-word headline breaks with the real one (and Hindi
      runs longer).
- [ ] Draw the **empty, short and long** case of every list: one testimonial or nine,
      three logos or twenty.
- [ ] Every claim on a page has a source in the content file or the brief. Label
      competitor claims: seen (with date) / read (with date) / `[recall — verify]`.
- [ ] Stock photos and decorative illustrations are not competitor evidence, and not
      product evidence either — never present a mock-up as a real screen.
- [ ] A confirmation or error appears **where the action was taken**; check which element
      the code actually writes it into.
- [ ] For every consent a visitor can give, there is a way to take it back (cookie
      settings in the footer; unsubscribe in every marketing email).
- [ ] **Never size a phone layout in `vw` inside a prototype frame.** `vw` is the
      browser, not the phone frame. `position:fixed` is fixed to the browser too.
- [ ] Prototype review controls get their own attribute prefix, must wrap, must not be
      sticky, and must sit above any overlay the prototype draws.
- [ ] When a container changes (modal → page, section → its own route), re-ask every
      decision that was justified by the old container.
- [ ] A request phrased as "on hover" is a request for a feature, not for hover. Build a
      real `<button>` and make hover a shortcut.
- [ ] When the user overrules a recommendation, design their version properly and make
      the consequence visible. Do not re-argue it, and do not quietly narrow it.
- [ ] An open invitation ("if you have a better idea") is not a licence. Build what was
      asked, then draw **one** alternative beside it, labelled, with the strongest
      argument against it.
- [ ] Before recommending a component or animation library, check it is maintained and
      measure its size against the JS budget in `nfr-budget.md`.
- [ ] Respect `prefers-reduced-motion` on every animation in the prototype, not only in
      the build.

---

## Open items for the human

| Item | Owner | Blocks |
|---|---|---|
| Where UX evidence (competitor captures, recordings) is kept, outside the repo | The user | Competitor benchmarks |
| Brand typeface and SVG logo | The user | Design tokens, first prototype |
| None of the carried-over patterns has been seen on this site yet | The user, via prototype reviews | Promoting any pattern past `heard` |

---

## Feedback log — newest first

| Date | Source | What was said | What it teaches | What changed | Status |
|---|---|---|---|---|---|
| — | — | Nothing yet. | — | — | — |

---

## Archive

Nothing archived yet.
