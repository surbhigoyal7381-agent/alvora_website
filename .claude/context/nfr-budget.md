# Non-functional budget — the Alvoraa marketing website

**Version 0.1 · 7 December 2026 · Status: DRAFT — needs a 30-minute agreement session**
Site profile: **public marketing site, Next.js (App Router) + TypeScript + Tailwind,
Vercel assumed `[ASSUMPTION]`. Visitors are buyers at 50–1,000-employee Indian
companies; the founder often opens a WhatsApp link on a mid-range Android phone.**

These are the numbers the engineer builds to, the test engineer asserts against, and
the reviewer checks. Two honesty rules:

1. **Every number here is a target derived from published guidance and market practice.
   None is a measurement.** Everything is `[TARGET]` until observed on our own site;
   anything inferred rather than sourced is `[ASSUMPTION]`; anything stated from memory
   that should be re-checked is `[VERIFY]`.
2. **A slice that cannot meet a number does not silently miss it.** It gets a dated,
   named exception recorded in its implementation notes.

**The laws and standards behind these numbers live in
`security-compliance-baseline.md`.** This file carries the *targets*; that file carries
the *obligations*. Where they disagree, the baseline wins and this file is corrected.

**Where the bar sits for this site.** A marketing site is judged in three seconds on a
phone and then again, slowly, by a security reviewer. The visitor asks: *does it load
and make sense* (speed, clarity), *can I trust them* (accuracy, security posture,
privacy), and *can I get to a person easily* (the demo path works, every time). Every
number below answers one of those. **Design for the traffic we will have in a year, not
for a launch-day spike we imagine** — static pages on a CDN already absorb far more than
we will see.

---

## 1 · Volume — design and test to these

| Dimension | Launch | 12 months | Design for | Notes |
|---|---|---|---|---|
| Pages | 12 | 40 | **100 routes** | Includes blog/resources if added. Build time must stay acceptable at this count |
| Monthly visits | 1,000 | 10,000 | **50,000** `[ASSUMPTION]` | Static/ISR pages make this a CDN question, not a server one |
| Form submissions per day | 5 | 30 | **100 real, 10,000 abusive** | **Spam, not real volume, is the load to design for** (§4) |
| Images per page | 5 | 15 | **30**, all through `next/image` | |
| Locales | 1 (en-IN) | 2 (en, hi) `[OPEN]` | **Routing that can take a second locale without a rewrite** | Do not build i18n before it is asked for; do not block it either |

**Rule:** no test claims performance on a page with placeholder images and lorem ipsum.
Test with real-size images and real copy length (Hindi runs longer).

---

## 2 · Performance — Core Web Vitals and budgets

Measured at the **75th percentile, mobile**, which is how Google assesses Core Web
Vitals. Lab tests (Lighthouse) approximate; field data (CrUX / Vercel Speed Insights)
decides once there is traffic.

| What | Budget | How it is proven |
|---|---|---|
| **LCP** (Largest Contentful Paint) | **≤ 2.5 s** p75 mobile | Lighthouse CI on every PR (mobile, simulated slow 4G); field data once available |
| **INP** (Interaction to Next Paint) | **≤ 200 ms** p75 | Field data; in lab, Total Blocking Time ≤ 200 ms as the proxy |
| **CLS** (Cumulative Layout Shift) | **≤ 0.1** p75 | Lighthouse CI; every image and embed has reserved dimensions |
| **Lighthouse score** — Performance, Accessibility, Best Practices, SEO | **≥ 90 each, on every key page, mobile** | Lighthouse CI assertion; a drop below 90 fails the build |
| First-load JavaScript per route | **≤ 150 KB gzipped** `[TARGET]`, Home ≤ 120 KB | `next build` route-size output recorded in the PR; CI fails on a rise of > 10 KB without a stated reason |
| Client components | **Only where interaction needs them** | Reviewer counts `'use client'` files in the diff and asks why for each |
| Hero / LCP image | **≤ 200 KB** delivered, AVIF/WebP via `next/image`, `priority` set | Network panel / Lighthouse |
| Any other image | **≤ 150 KB** delivered, lazy below the fold, explicit `sizes` | |
| Total page weight, first view | **≤ 1 MB** on mobile `[TARGET]` | Lighthouse |
| Web fonts | **≤ 2 families, ≤ 4 files**, self-hosted via `next/font`, `display: swap`, subset to the scripts used | No layout shift from font swap (CLS) |
| Third-party scripts before consent | **Zero** | Network log on a fresh profile, asserted in Playwright |
| Third-party scripts after consent | Each one listed in `07-devops-inputs.md` with its weight; loaded with `next/script` `afterInteractive` or `lazyOnload` | |
| Time to First Byte, static page | **≤ 800 ms** p75 `[TARGET]` | Pages are static or ISR by default; a dynamic page states why |
| Form submit round trip | **≤ 1.5 s** to a visible success state | Playwright timing |

**Next.js traps to test for, not hope about:** a `'use client'` at the top of a layout
that drags a whole tree into the bundle; a large icon or animation library imported
whole; `next/image` without `sizes`, serving desktop images to phones; a font loaded
from a `<link>` instead of `next/font`; a page made dynamic by an accidental
`cookies()`/`headers()` call; a video or map embed that loads before the visitor asks
for it.

---

## 3 · Availability, reliability and recovery

| What | Budget |
|---|---|
| Site availability | **99.9% monthly** `[TARGET]` — largely inherited from the host's CDN |
| Demo form path | **99.9%, and never fails silently.** If the back end (email/CRM) is down, the submission is still captured or the visitor sees an honest fallback (a direct email address) |
| Rollback | **≤ 5 min** — redeploy the previous production deployment from the host's dashboard; no rebuild required `[VERIFY against the chosen host]` |
| Preview before production | **Every change is seen on a preview deployment before it reaches production** |
| Broken links | **Zero internal 404s** at release; link checker in CI |
| Content backup | The repo is the backup for MDX content; a CMS, if chosen, needs its own export path `[OPEN]` |

**Every external call** (form delivery, CRM, captcha verify) gets a timeout, a bounded
retry, and a **defined end state** — retry / fall back / tell the visitor honestly.
A lead that vanished because a webhook timed out is the most expensive bug this site can
have, and nobody notices it.

---

## 4 · Security — what the reviewer will poke at

Full obligations in `security-compliance-baseline.md`. The budgets:

| Control | Budget |
|---|---|
| HTTPS | **Everywhere**, HSTS on, no mixed content |
| Security headers | CSP (no `unsafe-inline` for scripts where avoidable — nonce or hash), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` denying what we do not use, `frame-ancestors 'none'` (or `X-Frame-Options: DENY`). **Grade A on a header scanner** `[TARGET]` |
| Form abuse | **Server-side validation (zod) on every field**; honeypot; rate limit per IP (e.g. 5 per 10 min) `[TARGET]`; captcha only if spam gets through the first two |
| Secrets | **Never in the client bundle.** Only `NEXT_PUBLIC_` variables reach the browser, and none of those is a secret. CI greps the build output for known secret patterns |
| Dependencies | `npm audit --omit=dev` with **no high or critical** at release; lockfile committed; new dependency needs a stated reason and cost |
| Vulnerability response | Critical ≤ 7 days, High ≤ 30 `[ASSUMPTION — agree]` |

---

## 5 · Privacy — lead data is personal data

| Requirement | Budget |
|---|---|
| Fields on the demo form | **Minimum necessary.** Name, work email, company, company size, optional message. Every extra field needs a reason in the spec |
| Personal data in logs, analytics events, error reports, URLs | **Never.** No email in a query string; analytics events carry no form values |
| Consent | **No non-essential cookies or trackers before an affirmative choice**; reject as easy as accept; choice remembered and changeable from the footer |
| Notice | A clear notice at the point of collection, linking to a privacy policy that matches what the site actually does |
| Retention of leads | `[OPEN — the user / counsel]`; whatever is chosen is written in the privacy policy and enforced where the leads live |
| Test data | **Synthetic.** Never a real lead in a fixture or a screenshot |

---

## 6 · Accessibility

- **Target: WCAG 2.2 level AA** on every page.
- Every input labelled; errors say what to do next and are announced to screen readers.
- Keyboard reachable; focus always visible; skip link to main content.
- **Colour is never the only signal.** Brand purple `#8B3A8E` and teal `#1882A5` must be
  checked for contrast in each use — teal on white for body text is a likely fail
  `[VERIFY with a contrast checker]`.
- Usable at **200% zoom** and on a **360 px** viewport; no horizontal scroll.
- Respect `prefers-reduced-motion` — animations off or reduced.
- Targets **≥ 24 × 24 px** (WCAG 2.2 AA minimum); **44 px** for primary actions on touch.
- Automated checks (axe in Playwright) catch roughly a third of real issues. **Budget a
  manual keyboard and screen-reader pass** and say in every test report what was
  automated and what was not.

---

## 7 · SEO basics

| What | Budget |
|---|---|
| Unique `<title>` and meta description per page | **100%**, via the Metadata API |
| One `<h1>` per page, logical heading order | **100%** |
| `sitemap.xml` and `robots.txt` | Generated (`src/app/sitemap.ts`, `src/app/robots.ts`); preview deployments **noindex** |
| Canonical URLs | Set on every page; one host (with or without `www`) redirects to the other |
| Open Graph / social image | Every key page — this is how the WhatsApp link preview looks |
| Structured data | `Organization` on Home; `SoftwareApplication` / `Product` only if accurate `[TARGET]` |
| Image `alt` | Meaningful on content images; empty on decorative ones |

---

## 8 · Observability

- **Real-user Web Vitals** collected (host analytics or a consented tool) and reviewed
  monthly against §2.
- **Form delivery monitored:** every submission has an outcome logged (delivered /
  failed / spam-blocked) with **no personal data in the log** — an ID and a timestamp.
- **Alert with a named owner** on: form delivery failures, production build failure,
  5xx spike, certificate expiry.
- Test: **someone can answer "did the lead from yesterday afternoon arrive?" from the
  logs alone.**

---

## 9 · Maintainability

- Follow `nextjs-conventions.md`. Tailwind tokens, not one-off hex values.
- **One source per fact.** Pricing, plan names, certifications and the hosting location
  each live in one content file and are rendered everywhere from it — a trust page and
  a pricing page that disagree is a defect.
- New dependency requires a stated reason and a stated cost (bundle size, maintenance).
- Next.js major upgrades are their own slice, not a side effect.

---

## 10 · Cost

| Ceiling | Budget |
|---|---|
| Hosting per month | `TODO — the user sets it.` Note: Vercel's free Hobby plan is for non-commercial use; a company marketing site likely needs a paid plan `[VERIFY current terms and price]` |
| Third-party tools (CMS, forms, analytics, captcha) | Each priced in `07-devops-inputs.md` before adoption; free tier limits stated |
| Cost review cadence | Quarterly |

---

## Open questions

| Question | Owner | Blocks |
|---|---|---|
| Hosting choice and monthly ceiling | The user | §3, §10 |
| Analytics tool — host-native, privacy-first, or GA4 | The user, with security | Consent design, §5 |
| Where leads go and how long they are kept | The user / counsel | Form back end, privacy policy |
| Hindi locale in scope? | The user | §1 routing |
| Is 150 KB first-load JS realistic with the chosen design? | Engineer, after the first page | §2 |

## Assumptions

- `[ASSUMPTION]` Vercel hosting; static/ISR by default.
- `[ASSUMPTION]` Traffic figures in §1 are guesses; replace with observations after a
  quarter.
- `[ASSUMPTION]` India-primary audience on mobile data sets the performance profile.
