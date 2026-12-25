# Security & compliance baseline — the Alvoraa marketing website

**Version 0.1 · 7 December 2026 · Status: DRAFT — needs counsel review before anything
here is quoted to a customer or turned into a policy page.**

Every agent on this team reads this file. It is the register of laws and standards the
**website** is built to, and — more usefully — what each one actually obliges the site
to do. The product's own (much larger) baseline lives in the app repo; do not import its
obligations here unless the site itself triggers them.

> **Three honesty rules, and they are not decoration.**
>
> 1. **No agent on this team is a lawyer, and each must say so when it matters.** This
>    file states obligations as *engineering requirements derived from published
>    sources*, never as legal advice. Every ⚠ item names a human who must confirm it.
> 2. **Regulation moves faster than this file.** Each entry carries the date it was last
>    verified. Anything older than 90 days is stale — re-check before relying on it,
>    and write `[stale — re-verify]` if you use it anyway. Items written from memory
>    and not yet checked against a source carry `[VERIFY]`.
> 3. **A control that exists only in a document is not a control.** For every
>    obligation below, ask: *what in the site, the pipeline or the runbook makes this
>    true, and what test proves it?* No answer means a gap on the backlog — not a
>    sentence in the privacy policy.

---

## 1 · What the website actually does with data

Small, and it should stay small. Every new item on this list is a compliance event.

| Data | Where it comes from | Why |
|---|---|---|
| Lead details (name, work email, company, size, message) | Demo / contact form | To reply and arrange a demo |
| Analytics events | Visitor's browser, **after consent** if non-essential | To measure conversion |
| Server/access logs | Host (IP, user agent, path, time) | Security and operations |
| Consent choice | Visitor's browser (cookie or local storage) | To honour the choice |

**The site holds no customer HR data and must never link to, embed, or proxy the
product's data.** A login link to the app is a link, nothing more.

---

## 2 · Which regimes apply, and why

| Regime | Applies because | Status for the site |
|---|---|---|
| **India — DPDP Act 2023 + DPDP Rules 2025** | We collect personal data of people in India through the form; for our own leads **we are the Data Fiduciary** | **Primary** |
| **India — IT Act 2000, SPDI Rules 2011** | The older regime required a published privacy policy for bodies collecting personal information | ⚠ Counsel: how much survives as DPDP phases in `[VERIFY]` |
| **India — CERT-In Directions, 28 April 2022** | Incident categories include website defacement and unauthorised access; 6-hour reporting | Applies to us as a company; see §4 |
| **India — Consumer Protection Act 2019 and CCPA Guidelines on Dark Patterns (2023)** | Misleading claims and manipulative UI | ⚠ Counsel: how far they reach a B2B site `[VERIFY]` — build as if they apply, it costs nothing |
| **EU — GDPR + ePrivacy (cookie consent)** | Only if we target EU visitors or monitor their behaviour (analytics can count) | ⚠ **The user must confirm EU targeting.** Building the consent banner to GDPR standard anyway is cheap and covers DPDP too |
| **OWASP Top 10 / ASVS 5.0** | Application-level verification for the form and headers | **Adopt now** — Level 1 for the site; the form path to Level 2 practices |
| **WCAG 2.2 AA** | Accessibility | See `nfr-budget.md` §6. ⚠ Whether any accessibility law binds this site is for counsel `[VERIFY]` |
| **PCI DSS** | Only if the site takes card payments | Out of scope — keep it that way; send any payment to a hosted processor |

**Rule:** build to the **strictest applicable obligation**, once. One consent banner,
one privacy policy, one form flow that satisfies DPDP and GDPR together — not two
half-systems.

---

## 3 · India — DPDP Act 2023 and DPDP Rules 2025

*Inherited from the app's baseline, phase dates checked there 23 Nov 2026: Rules
notified 13/14 Nov 2025; most Data Fiduciary obligations in force after 18 months —
**13 May 2027** in most sources. ⚠ Confirm with counsel. Not re-verified for this file.*

### What it obliges the website to do

| Obligation | What must exist on the site |
|---|---|
| **Notice** — clear, itemised, plain language, at or before collection | A short notice beside the form submit button stating what we collect, why, how long, and how to withdraw — linking to the full privacy policy. Versioned; the form records which version the person saw |
| **Consent** — free, specific, informed, unambiguous, affirmative; withdrawable as easily as given | **No pre-ticked boxes.** Separate, optional consent for marketing email, distinct from "reply to my demo request". A working withdrawal route (unsubscribe link, privacy email) |
| **Purpose limitation** | A demo request is not consent to a newsletter. Leads are tagged with the purpose they gave |
| **Data minimisation** | Only the fields in §1. Each extra field needs a reason in the functional spec |
| **Correction and erasure** | A stated route (email to a named contact) and a process that actually deletes from wherever leads live |
| **Security safeguards** | §5 |
| **Breach handling** | Intimation to affected people and the Data Protection Board; detailed Board report within 72 hours. A small lead list still counts |
| **Grievance redressal** | A named grievance contact published on the privacy page, with a response time |
| **Children's data** | Out of scope for a B2B site — **say so in the privacy policy** |

---

## 4 · India — CERT-In Directions, 28 April 2022

*Inherited, verified 24 Aug 2026 in the app's baseline. ⚠ Confirm current text with
counsel.*

| Direction | What it means for the website |
|---|---|
| **Report specified incidents within 6 hours of becoming aware** | Website defacement and unauthorised access are named categories. A defaced marketing site is a reportable incident, not just an embarrassment |
| **ICT logs for a rolling 180 days, within Indian jurisdiction** | ⚠ Host logs on a global CDN are retained briefly and stored abroad by default `[VERIFY the chosen host's retention and region]`. Counsel must say whether this binds the marketing site's logs; check whether the product's logs also stay in India now that hosting is stated as India |
| **Time synchronisation** | Managed by the host; record that fact |
| **Point of contact** | The company's existing CERT-In contact covers the site |

---

## 5 · Website security controls

| Area | Control | Proven by |
|---|---|---|
| Transport | HTTPS only, HSTS, TLS managed by the host | Header test in CI |
| Headers | CSP, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'` — set in `next.config` or middleware, one place | Playwright asserts response headers on key routes |
| Forms | Server-side validation with zod; honeypot; per-IP rate limit; captcha only if needed; output never reflects raw input as HTML | Unit tests for the schema; e2e for honeypot and rate limit |
| Injection | No `dangerouslySetInnerHTML` on anything a visitor or CMS editor can influence, unless sanitised | Reviewer greps the diff |
| Secrets | Server-only env vars; never `NEXT_PUBLIC_`; never committed; `.env*` git-ignored | CI scans the client bundle |
| Third-party scripts | Each listed with purpose, data sent, and consent category; loaded only after consent if non-essential; CSP allow-list matches the list exactly | Network log on a fresh profile |
| Supply chain | Lockfile committed; `npm audit` gate; Dependabot or equivalent; no package without a maintainer and a reason | CI |
| Preview deployments | Not indexed; ⚠ protected if they show unreleased claims or pricing | Header/robots check |
| Domain | DNS changes need the user's explicit approval — **the apex domain serves the production app today** | Change process |

---

## 6 · EU — GDPR and ePrivacy (if applicable)

⚠ **Applicability first — the user must give a yes/no on EU targeting.**

- **Cookie consent:** non-essential cookies (analytics, ads, session replay) only after
  prior, affirmative consent; "Reject" as prominent as "Accept"; no cookie wall; choice
  changeable later. Strictly necessary cookies need no consent.
- **Lawful basis** for lead handling (likely legitimate interests or consent) — ⚠ counsel.
- **Transfers:** if leads go to a US tool (CRM, email), the transfer mechanism must be
  stated `[VERIFY with counsel]`.
- **Rights:** access, erasure, objection to marketing — the same route as DPDP §3.

---

## 7 · The trust page — accuracy is the control

The security reviewer reads our trust page against their questionnaire. Everything on
it must be true **today**, and sourced from one content file.

| Topic | What may be said (as of the app's records) |
|---|---|
| Hosting location | **India**, per the user on 7 Dec 2026. (The app notes of 6 Sep 2026 said France, at Contabo.) ⚠ Confirm the provider and region before the trust page goes live |
| Certifications | **None held** per the app's records (ISO 27001 / SOC 2 were "decide"). Say "in progress" only with a date the user has committed to |
| Product refusals (no AI ratings, no emotion analysis, no inbound firewall rule) | Yes, once re-confirmed (`product-context.md` §6) |
| Sub-processors | Only a list the user has approved |

**Never** use certification badges, compliance logos or "bank-grade" style language the
company has not earned.

---

## 8 · Conflicts to resolve deliberately

| Tension | The two pulls | How to resolve |
|---|---|---|
| **Measurement vs consent** | Marketing wants full analytics; consent-first loses data | Consent-first. Optionally a cookieless, aggregate-only tool as "essential" — ⚠ counsel confirms that classification |
| **Lead quality vs minimisation** | Sales wants ten fields; the law and conversion want four | Four fields; enrich later in conversation, not on the form |
| **Trust copy vs truth** | A stronger claim converts better | The truth, stated well. A false claim is found in the security review and loses the deal |
| **Spam defence vs accessibility** | Captchas block bots and people | Honeypot and rate limit first; an accessible captcha only if spam gets through |

---

## 9 · How this file is used

- **Product manager** — names the regime in every brief; never proposes a claim §7 forbids.
- **Business analyst** — every spec has a compliance-impact section listing data
  collected, purpose, consent and notice.
- **Engineer** — implements the control and says which obligation each one discharges.
- **Test engineer** — writes the test that *is* the evidence.
- **Reviewer** — verifies the mapping and blocks on an unmet obligation.
- **Security & privacy engineer** — owns this file, keeps the dates fresh, and owns the
  privacy policy's accuracy against the running site.

**Nobody on this team gives legal advice.** We prepare precise questions for counsel and
implement the answers. Privacy policy and terms text is drafted for counsel's review,
never published as final by an agent.

---

## Open questions

| Question | Owner | Blocks |
|---|---|---|
| Does the site target EU visitors? | The user | §6, consent design |
| Lawful basis for leads; marketing email consent wording | Counsel | Form copy |
| Lead retention period and where leads are stored | The user / counsel | Privacy policy, form back end |
| Named grievance contact | The user | Privacy page |
| Does CERT-In log residency bind the marketing site's host logs? | Counsel | Host choice |
| Which analytics tool, and is it "essential"? | The user, with counsel | Consent banner |
| Trust page facts: hosting, certifications, sub-processors | The user | Trust page |

## Assumptions

- `[ASSUMPTION]` The site collects only the data in §1.
- `[ASSUMPTION]` No payments on the site; PCI DSS out of scope.
- `[ASSUMPTION]` GDPR is anticipatory until the user confirms EU targeting.
- `[ASSUMPTION]` Vercel hosting; its log retention and region not yet checked.
