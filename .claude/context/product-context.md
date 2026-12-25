# Product context — the Alvoraa marketing website

> **Brand spelling on the website: "Alvora" (one A at the end), decided by the user on
> 10 Dec 2026.** Use "Alvora" / "ALVORA" in all visible text. Web addresses (alvoraa.co,
> the login link) and internal file names keep the double A until the user changes them.
> The older "Alvoraa" spelling below is kept only where it quotes the source documents.

**Version 0.1 · 7 December 2026 · Status: DRAFT for the user's review**
Read by every agent on this team before it does anything.

> **How this file was built, and its weakness.** It was adapted from the Alvoraa HR
> app's own `product-context.md` (v0.1, 24 Aug 2026), its rebrand plan
> (`REBRAND_GRACE_TO_ALVORAA_PLAN.md`, 18 Aug 2026), its design guide and its live theme
> stylesheet. **Nothing here was checked against the app as it runs today, and the
> website repo is empty.** Every claim about what the product does is inherited and
> marked `[UNVERIFIED — confirm with the user]`. The website exists to sell the product
> honestly, so a wrong product claim here becomes a wrong claim on a public page.

---

## 1 · What the website is for

This repo is the **public marketing website for Alvoraa**. It is not the product. The
product (the HR app) lives in a separate repo and on its own domain; this site explains
it, earns trust, and turns the right visitors into conversations.

**Goals, in priority order** `[ASSUMPTION — the user to confirm the order]`:

1. **Demo requests** from qualified buyers — the primary conversion.
2. **Trust** — a security-conscious buyer must find the security, privacy and
   compliance answers without asking. For this buyer, trust content *is* conversion
   content (see §6).
3. **Sign-ups / trial starts** — only if a self-serve path exists. `[OPEN — is there one?]`
4. **Search visibility** for the categories in §2's language list.

**Success measures** `[TARGET — none instrumented yet]`: qualified demo requests per
month, visit-to-demo conversion rate, share of demo requests that reach a sales call,
organic sessions on category pages. **Banned as success measures:** raw page views,
time on page, bounce rate on its own — they measure attention, not intent.

---

## 2 · What we are selling — Alvoraa, the product

**Alvoraa** is a talent and performance management and people engagement platform,
built to raise the experience of people at work — professionally, visibly and
measurably. It contains the record-keeping an HRMS contains, but that is the floor,
not the product. An HRMS answers *what happened*; Alvoraa answers *what is happening to
performance and to people, and what to do about it*.

**The two mechanics that carry the whole story** `[UNVERIFIED — confirm with the user]`:

- **Evidence-first** — goal progress moves when evidence is submitted and approved, not
  when someone types a number. A rating is *defensible* rather than *asserted*.
- **Closed-loop** — goals → appraisal → calibration → compensation → approval → letters
  → posting to payroll. Most mid-market platforms stop at the rating and hand the rest
  to a spreadsheet.

**The line:** *every rating traces to evidence; every decision closes into an outcome.*

**Portfolio.** AllAboutHR is the house (a services business since April 2019); Alvoraa
is the platform brand. Alvoraa Hire (recruitment) and Alvoraa Gig (contractor
workforce) are named as siblings. `[OPEN — do they get pages on this site, a mention,
or nothing yet?]`

### Language discipline (binds every page and every agent's draft copy)

**Use:** talent and performance management platform · people engagement · people
experience at work · evidence-first · closed-loop · defensible decisions · calibration
· pay-for-performance.

**Avoid:** *HRMS* as the headline noun · *HR software* · *employee database* ·
*engagement* as an unmeasured abstraction · any claim that the analytics or pulse layer
ships today · superlatives we cannot prove ("India's best", "#1").

> ⚠ **Inconsistency to resolve, not paper over.** The app's rebrand commit named the
> product "Alvoraa HRMS", while the positioning says "not an HRMS". The website must
> pick one public product name. `[OPEN — the user]`

---

## 3 · Brand — names, colours, type

**Spelling: `Alvoraa` — double "a", everywhere.** Decided 18 Aug 2026 in the app's
rebrand plan, for both the brand and the code namespace. Older material says "Alvora",
"Alvox" or "Grace"; all three are wrong on this site. Two traps: the app's theme file
and CSS variables still use the single-a prefix `alvora-`, and the source
product-context was titled "Alvora HR". Neither is the brand. Domain: `alvoraa.co`.

**Brand colours** — taken from the live app theme (`alvora_theme.css`), which states
they were extracted from the Alvoraa logo:

| Role | Hex | Note |
|---|---|---|
| Primary purple | `#8B3A8E` | Logo purple; the app's `-600` step. Full 50–950 scale exists in the app theme — copy it, do not regenerate it |
| Secondary teal | `#1882A5` | Logo teal; the app's teal `-600` step, with its own 50–950 scale |

Both scales also have dark-mode mappings in that file. Turn them into Tailwind theme
tokens once (see `nextjs-conventions.md`); never hard-code a hex in a component.

⚠ **`Design_Theme_Guide.md` in the app repo is a legacy guide for a client ("Grace Group
HRMS"), with a different purple (`#5B4B8A`) and a warm-cream background.** Use it for
its general principles only (8 px spacing base, WCAG AA contrast, card layouts), not for
brand values.

**Type:** no brand typeface was found. The app uses a system stack that includes
`"Noto Sans Devanagari"` for Hindi; the legacy guide suggests Inter. A marketing site
usually wants a chosen face. `[OPEN — the user picks; load it with next/font]`

**Logo assets** exist in the app repo: `alvoraa_portal/brand/alvoraa-logo-master.jpg`
and PNG logo, mark and favicon under `alvoraa_portal/public/images/`. A JPG master is
not good enough for a website — ask for an SVG. `[OPEN]`

---

## 4 · Who visits, and what each needs from the site

Target buyer: **Indian companies of 50–1,000 employees** — HR heads, founders and CFOs.
The product's primary segment (stated by the user, 24 Oct 2026) is **non-tech Indian
manufacturing, distribution and trading MSMEs**, where HR is often one person who also
does accounts and owners check things on WhatsApp. `[OPEN — does the website lead with
that segment, or with a broader mid-market message?]`

| Visitor | What they came for | What the site must give them | Device / context |
|---|---|---|---|
| **HR head / HR manager** (densest evaluator) | "Will this make my cycles run without chasing?" | Concrete workflows, real screens, how a rating is defended. A demo path that does not demand a long form | Laptop, during work hours |
| **Founder / MD** (economic buyer) | "Is this worth it, and can I trust them?" | The one-line value, proof (customers, outcomes), pricing posture, a fast way to talk | Phone, five minutes, often via a WhatsApp link |
| **CFO / finance head** | Cost, pay-for-performance control, vendor risk | Pricing or pricing logic, the comp/increment story, security posture | Laptop |
| **Customer IT / security reviewer** | Gates the purchase | Trust page: hosting location, data protection posture, sub-processors, certifications *as they actually stand* | Their questionnaire beside our page |
| **Data protection / compliance** | DPDP exposure | A privacy policy that is accurate, a named grievance contact, what the product does not do with data | — |
| **Job seeker / partner / press** | Secondary | Clear routes out (careers, contact) so they do not clog the demo form | Mixed |

**Phone first for the founder.** A link shared on WhatsApp opens on a mid-range Android
phone on mobile data. That is the device the performance budget is set for.

---

## 5 · Honest build status — what the site may and may not claim

The site must state built vs roadmap explicitly. Overclaiming to a mid-market CHRO is
the fastest way to lose them, and to a security reviewer it is disqualifying.

| Pillar | Status (inherited, 19 Aug 2026) | May the website claim it? |
|---|---|---|
| Performance management (cycles, cascaded goals, evidence, calibration) | Built | Yes |
| Compensation / reward (merit cycles, budgets, policy, letters, payroll posting) | Built | Yes |
| Core HR & absence (employee master, leave, attendance, geo-fenced shifts) | ~90% | Yes, without "complete" |
| Onboarding | Partial | Only what exists; no offboarding claim |
| One-to-one & feedback | Partial | Carefully |
| People engagement (pulse, eNPS) | Not built | **Roadmap only, labelled** |
| Learning, talent & succession, analytics | Not built / stub | **Roadmap only, labelled** |

`[UNVERIFIED — the app has moved since August. Re-confirm every row with the user before
it goes on a page.]`

---

## 6 · What we deliberately do NOT do — usable as trust copy

These are product refusals. Several make strong website copy because buyers fear the
opposite. Each must be re-confirmed before publishing.

1. **No payroll processing** — we post to payroll; we do not run it.
2. **No AI-set or AI-proposed ratings** — a named, accountable human chooses the number.
3. **No emotion, voice or facial analysis.**
4. **No passive behavioural monitoring** as a performance input — outcomes, not activity.
5. **No forced bell curve by default.**
6. **No inbound firewall rule** asked of the customer — outbound polling only.
7. **No feature-parity race** with Darwinbox, Keka or Workday — we win on evidence,
   explainability and the closed loop.

**And what the website itself will not do:** no dark patterns on forms, no pre-ticked
consent, no third-party trackers before consent, no fake urgency, no invented
testimonials or logos, no competitor names used in ways that imply endorsement.

---

## 7 · Competitive frame — marketing sites to benchmark

Recall-risk by nature. Mark every claim you did not re-check as `[recall — verify]`.

| Product | Benchmark their site for | Our angle |
|---|---|---|
| Darwinbox | Enterprise trust signals, breadth messaging | Smaller, sharper, explainable, priced for 50–1,000 |
| Keka | Indian mid-market tone, pricing page, demo flow | Evidence and automation over manual updates |
| greytHR | SMB payroll-led messaging, India compliance content | We are not payroll-led; we post to it |
| Zoho People | Self-serve trial, suite cross-sell | Depth in performance and pay, not suite breadth |
| BambooHR, HiBob, Rippling | Polished product storytelling, global trust pages | India-first, DPDP-aware |
| HROne | Increments driven by ratings | Plus the evidence chain under the rating |

---

## 8 · Key pages (first cut)

`[ASSUMPTION — the product manager confirms or re-orders at the first /product-priorities]`

Home · Product (performance, compensation, core HR & attendance — one page or several) ·
Why Alvoraa / how evidence-first works · Pricing (or "talk to us" with a stated reason) ·
Security & trust · Customers / case studies (only with written permission) · About ·
Contact / Book a demo · Privacy policy · Terms · Cookie notice · 404.

**Languages:** the product is English and Hindi at parity on employee screens. The
buyer site is likely English-first. `[OPEN — is a Hindi version in scope, and when?]`

---

## 9 · Constraints

- **Team:** small. `TODO — the user to state it; it changes what "thin slice" means.`
- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS. Hosting: Vercel assumed
  `[ASSUMPTION]`.
- **Cost ceilings:** see `nfr-budget.md` §Cost.
- **Content source:** none chosen yet — MDX in the repo, or a headless CMS. `[OPEN]`
- **Deadlines:** `TODO — and say why each is hard.`

---

## 10 · Open risks the team must not lose

| # | Risk | Why it matters | Owner |
|---|---|---|---|
| 1 | **Domain collision** — `alvoraa.co` is the product's production app today (and `dev.`, `demo.` and customer subdomains exist). Where does the website live? | Putting the site on the apex could break the app; a wrong DNS change takes production down | The user |
| 2 | **Overclaiming** — inherited build status is months old | A false feature claim on a public page is a trust failure and a possible consumer-law issue | Product manager |
| 3 | **Hosting truth on the trust page** — the user stated on 7 Dec 2026 that data is hosted in India (the app notes of 6 Sep 2026 said France). The website now says India | If the move is not complete, an India-hosting claim is false. Confirm provider and region before publishing | Security & privacy engineer |
| 4 | **"Alvoraa" trademark search** not done in Indian software and HR-services classes | Rename risk after brand and SEO spend | The user / counsel |
| 5 | **Customer names** (from the app's customer list) used without written permission | Breach of confidence; the app's own notes treat customer records as confidential | Product manager |

---

## Open questions

| Question | Owner | Blocks |
|---|---|---|
| Website domain / subdomain, given `alvoraa.co` hosts the app | The user | Deploy, DNS, SEO |
| Public product name: "Alvoraa", "Alvoraa HR", or other | The user | Every page title |
| Self-serve sign-up: does it exist? | The user | Primary CTA design |
| Lead segment: MSME manufacturing/trading, or broad mid-market | The user | Home page message |
| Brand typeface; SVG logo | The user | Design tokens |
| Content source (MDX vs CMS) | The user, with the engineer | Content model |
| Which customers may be named, with written permission | The user | Customers page |
| Hindi version in scope? | The user | IA, i18n routing |
| Where demo requests go (email, CRM, sheet) | The user | Form back end |

## Assumptions

- `[ASSUMPTION]` Audience is 50–1,000-employee Indian companies; HR heads, founders, CFOs.
- `[ASSUMPTION]` Demo request is the primary conversion.
- `[ASSUMPTION]` Vercel hosting.
- `[ASSUMPTION]` Product build status from 19 Aug 2026 still holds — re-verify.
