# Definition of Ready / Definition of Done

Two checklists. They are gates, not paperwork: an agent that cannot tick a box says
so out loud rather than passing soft work downstream. **Ticking every box does not
approve anything — the user still decides.**

## Definition of Ready — a slice may start build when…

**The brief**
- [ ] One named visitor persona gets one complete outcome. Not a fragment of five.
- [ ] The job to be done is written in the visitor's own words.
- [ ] A competitive analysis of marketing sites is present, every claim labelled
      seen / read with date / `[recall — verify]`, including what we will NOT copy.
- [ ] The Kano class is stated and marked **survey** or **proxy**, with the demand
      evidence behind it.
- [ ] Visitor-persona journeys are decided — each idea from the UX opportunities scan
      marked in this slice / later / no, with a reason.
- [ ] The WOW moment is named, specific, and achievable inside this slice.
- [ ] Out of scope is written down explicitly.
- [ ] The user approved the brief.

**The design** *(when the slice changes a page)*
- [ ] A **clickable prototype** exists and the user reviewed it at the design check.
- [ ] The user's feedback is logged in `.claude/context/ux-learnings.md`.
- [ ] Every state is designed: loading, error, empty, success, not found.
- [ ] Mobile, tablet and desktop layouts are designed, not left to chance.

**The requirements**
- [ ] `01c-security-privacy-requirements.md` is written — even when the finding is "no
      personal data touched" — with numbered `SEC` and `PRIV` requirements.
- [ ] `07-devops-inputs.md` §1–3 are written, with numbered `OPS` items.
- [ ] Gap analysis done: reuse / extend / build new / drop, decided per requirement
      against what the repo **actually** has (verified in source, not recalled).
- [ ] The epic and user stories are written — named personas, INVEST-checked, sized,
      linked to prototype screens — including the "must not" stories.
- [ ] Every story has at least one Given/When/Then acceptance criterion with an
      observable oracle.
- [ ] **Traceability is complete:** every brief line, prototype screen, `SEC`, `PRIV` and
      `OPS` item maps to an acceptance criterion, or is marked "not adopted" with the
      user's decision recorded.
- [ ] Every form has its fields, validation rules, error and success copy, and the
      destination of its data written down.
- [ ] SEO metadata (title, description, canonical, Open Graph) is written for each new
      or changed page, and redirects for any moved URL.
- [ ] Analytics events are named, with what fires them and whether they need consent.
- [ ] Edge cases listed: JavaScript slow or off, slow network, very long or very short
      content, missing image, double submit, bots, small screens, zoom to 200%.
- [ ] NFR numbers for this slice are pulled from the budget and made specific.
- [ ] Every ⚠ COMPLIANCE question names a human who must decide and what it blocks.
- [ ] No product claim on the page is unverified — features, customer logos, numbers,
      certifications and testimonials each have a named source the user confirmed.
- [ ] Open questions have owners and none of them blocks the first day of work.

If more than two boxes fail, the slice goes back. That is cheaper than building it twice.

## Definition of Done — a slice may be presented for deploy when…

**Functional**
- [ ] Every AC met, or explicitly waived by the user with a reason.
- [ ] Unhappy paths work: bad input, failed submit, not-found route, empty content.
- [ ] The WOW moment exists in the shipped code, not in a follow-up ticket.
- [ ] The built pages match the prototype the user approved, or every difference was
      agreed by the user.

**Quality**
- [ ] Automated tests cover every AC and the edge cases; each test fails when the
      feature is broken.
- [ ] Every `SEC`, `PRIV` and `OPS` item has a test, or is listed as an untested control.
- [ ] Lint, typecheck, tests and `npm run build` run — real output, real result. No red.
- [ ] No broken internal links.

**Process** *(`CLAUDE.md` §1 and §2)*
- [ ] Impact analysis written **before** any file was edited, covering routes and shared
      components, every caller grepped, each visitor persona, and conversion/SEO impact.
- [ ] Each of the seven non-functional dimensions carries an explicit
      **improves / degrades / neutral** verdict — first in the proposal, then re-checked
      against the code actually written.
- [ ] The DevOps view on the strategy (`07` §4) was shown to the user with the engineer's.
- [ ] Strategy was approved by the user before implementation began.
- [ ] Built and tested locally first.
- [ ] Findings presented **before** `git commit`, with before-vs-after on each dimension.
- [ ] Work is on `dev`. Nothing pushed to dev, and nothing pushed or merged to `main`,
      without the user's explicit word for that step.
- [ ] Deploy approval requested separately, and not assumed from "fix this".

**Non-functional**
- [ ] Core Web Vitals and Lighthouse measured against the budget on the built site, not
      asserted.
- [ ] Client JavaScript added is justified; server components used wherever possible.
- [ ] Images use `next/image` with sizes; fonts use `next/font`.
- [ ] Accessibility checks done (axe plus keyboard pass); what is not automated is
      written down.
- [ ] Form validation runs on the server, not only in the browser.
- [ ] Failure paths defined: timeout, bounded retry, a clear message for the visitor.
- [ ] Errors are visible to us (logs or monitoring) without exposing details to visitors.

**Compliance**
- [ ] Every obligation named in the spec is discharged by a **mechanism in the code**,
      and each mechanism is named in the implementation notes.
- [ ] Every mechanism has a **test named after the obligation** — or appears in the test
      report as an untested control. Those are the only two options.
- [ ] No new personal-data field without a purpose, a destination and a retention answer.
- [ ] No analytics or marketing cookie or script runs before the consent the baseline
      requires.
- [ ] The privacy notice still describes what the site actually collects and where it goes.
- [ ] No secret in client code, in a `NEXT_PUBLIC_` variable, or in the repo.
- [ ] `06-security-review.md` marks every `SEC` and `PRIV` requirement met / partial / not
      met — with residual risk named, owned and dated.

**Release readiness**
- [ ] `07-devops-inputs.md` §5 is written: rollout from local to preview/dev to
      production, env vars per environment, deploy actions marked for the user's
      approval, post-deploy checks, rollback and monitoring.
- [ ] The preview/dev deployment was checked by the user before anything goes to `main`.

**AI (if applicable — e.g. a chatbot on the site)**
- [ ] Guardrails structural, not prompt-only.
- [ ] No visitor personal data sent to a model without consent and a stated purpose.
- [ ] Fallback and kill switch work.
- [ ] Must-refuse cases refuse; the bot cannot make product, pricing or legal promises.

**Handover**
- [ ] All slice artifacts written and consistent with each other.
- [ ] Reviewer, security and DevOps verdicts are SHIP, or SHIP WITH FIXES and the fixes
      are done.
- [ ] Anyone supporting this page can explain it from the artifacts alone.
