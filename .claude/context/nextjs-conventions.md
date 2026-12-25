# How we build on Next.js here

Conventions, not a tutorial. **`CLAUDE.md` in this repo is the authority for the code
approach; this file expands it.** Where they disagree, `CLAUDE.md` wins.

The framework's own documentation **for the installed version** and the code in
`node_modules` are the authority on APIs. **Where this file and the installed version
disagree, the installed version wins and this file gets corrected.**

---

## Rule zero: verify against the installed version

Next.js, React and Tailwind change between major versions (async `params`, caching
defaults, Tailwind v4's CSS-first config, the middleware file name). No agent may use a
function, file convention, config key or class it has not confirmed for the version in
this repo.

    cat package.json                                 # next, react, tailwindcss versions
    npm ls next react tailwindcss                    # what is actually installed
    grep -rn "export function <name>" src/           # does this helper exist?
    ls src/app                                       # what routes exist

If it is not in the installed version or in our source, it does not exist. Say so and
find the real one. Memory of "how Next.js does it" is a version you have not checked.

> ⚠ **The repo is empty at the time of writing (7 Dec 2026).** The layout below is the
> intended one. The first slice that scaffolds the app confirms it, records the exact
> versions here, and corrects anything that does not match.

---

## Framework-first — use Next.js, do not work around it

- **App Router only** (`src/app/`). No `pages/` directory.
- **Server Components by default.** Add `'use client'` only to the smallest component
  that needs state, effects, event handlers or browser APIs — a button, not the page
  that contains it. Pass server-rendered children into client components rather than
  making the parent a client component.
- **Static by default.** A page is static or ISR unless it has a stated reason to be
  dynamic. Calling `cookies()`, `headers()` or an uncached fetch makes a route dynamic —
  do it on purpose or not at all.
- **Use the built-ins before a package:** `next/image`, `next/font`, `next/link`,
  `next/script`, the Metadata API, `src/app/sitemap.ts`, `src/app/robots.ts`,
  `opengraph-image`, `not-found.tsx`, `error.tsx`, `loading.tsx`.
- Before proposing any change, ask two questions out loud: *does Next.js or the
  platform already handle this?* and *what else on the site does this touch?*

## Choose the cheapest mechanism

| Need | First choice | Avoid |
|---|---|---|
| A new page | A route folder with `page.tsx`, static | A client-side router or a catch-all that hides structure |
| Content that marketing edits | MDX or a typed content file in `src/content/` (or the CMS, once chosen) | Copy hard-coded inside components |
| A form submission | A **Server Action** or a **Route Handler** (`src/app/api/<name>/route.ts`) with zod validation | A third-party form script in the page; client-only validation |
| Interactivity (menu, tabs, accordion) | A small client component, or native `<details>` / CSS where enough | A UI framework for one widget |
| Styling | Tailwind utilities on brand tokens | CSS-in-JS, inline `style` for design values, a second CSS framework |
| Reused visual pattern | A component in `src/components/` once it is used **three** times | A component library for two uses |
| Images | `next/image` with `width`/`height` or `fill` + `sizes` | Raw `<img>`; unoptimised assets from `public/` at full size |
| Fonts | `next/font` (self-hosted, subset) | `<link>` to Google Fonts |
| Third-party script | `next/script` with an explicit strategy, gated on consent | A `<script>` tag in the layout |
| Redirects | `redirects()` in `next.config` | Client-side redirects |
| Security headers | `headers()` in `next.config`, or middleware for a CSP nonce — **one place** | Headers scattered across routes |

## No over-engineering — and here that has a specific meaning

- **No abstractions beyond what the task requires.** No abstraction until the third real
  use. Three similar sections are fine.
- **No feature flags** kept "for flexibility". (A consent gate on analytics is a legal
  control, not a feature flag.)
- **No new dependency without a stated reason and a stated cost** — bundle size from the
  build output, maintenance status, and what it would take to remove. Animation, icon
  and carousel libraries are the usual offenders.
- No state-management library, no data-fetching library, no ORM: a marketing site does
  not need them. If a slice seems to, that is a conversation with the user first.

## Think in visitor personas, always

Every change is evaluated from these. State what changes for each:

| Persona | Arrives as |
|---|---|
| **Founder / MD** | A WhatsApp link on a mid-range Android phone, mobile data, five minutes |
| **HR head** | Laptop, comparing us with two competitors in other tabs |
| **CFO** | Laptop; pricing and risk |
| **Security reviewer** | Laptop, their questionnaire beside our trust page |

See `product-context.md` §4 for what each needs.

## Server-side truth

Validation happens on the server. Client-side validation is a courtesy, never a
control. **Every Server Action and Route Handler is a public endpoint**, reachable
without our form: treat its input as hostile.

- Parse every input with a **zod** schema on the server; reject unknown fields.
- Rate-limit and honeypot every public form; never echo raw input back as HTML.
- Return a typed result (success / field errors / try-later), never a thrown stack.
- Never let a client value choose a file path, a redirect target outside our own
  domain, or an email recipient.

## Environment variables and secrets

- **Only `NEXT_PUBLIC_*` variables reach the browser, and none of them is ever a
  secret.** API keys, webhook URLs and CRM tokens are server-only.
- Mark server-only modules with `import 'server-only'` so a client import fails the
  build.
- Variables are read in one module (`src/lib/env.ts`), validated with zod at start-up,
  and imported from there — never `process.env.X` scattered through components.
- `.env*.local` is git-ignored. `.env.example` lists every variable with a comment and
  no real values. **Never print a secret value**, in a log, a test report or a chat.

## Styling and design tokens

- Tailwind only. Brand colours (purple `#8B3A8E`, teal `#1882A5`, with the full 50–950
  scales from `product-context.md` §3), type scale, spacing and radii are defined
  **once** as theme tokens — in `@theme` in `globals.css` (Tailwind v4) or
  `tailwind.config.ts` (v3), whichever the installed version uses `[VERIFY at scaffold]`.
- Components use token classes (`bg-brand-600`, `text-teal-700`), never arbitrary hex
  values (`bg-[#8b3a8e]`). An arbitrary value in a diff needs a reason.
- Semantic colours (success, warning, error) are fixed tokens, separate from the brand.
- Dark mode only if a slice asks for it; if built, every foreground is checked against
  every background it can sit on.
- Keep class lists readable: extract a component, not an `@apply` soup.

## Data, content and caching

- Content is typed. A section's copy, images and links come from one content object;
  the component renders it. **One source per fact** — pricing, plan names, hosting
  location and certifications each live in one file.
- Fetches to external services happen on the server, with an explicit cache/revalidate
  choice written next to them.
- No query or fetch inside a loop over items; fetch once, map in memory.

## Metadata and SEO

- Every route exports `metadata` or `generateMetadata`: title, description, canonical,
  Open Graph. A shared title template lives in the root layout.
- One `<h1>` per page; headings in order.
- Preview deployments send `noindex`.

## Naming and structure

    src/
      app/                    routes; (marketing) route group for shared layout
        api/<name>/route.ts   route handlers
      components/             shared components, PascalCase.tsx
        ui/                   primitives (Button, Container, Section)
      content/                typed content / MDX
      lib/                    helpers, env.ts, validation schemas
    public/                   static files that must keep their URL (favicon, robots-verified files)
    tests/e2e/                Playwright
    docs/slices/<id>/         slice artifacts

- Route folders: `kebab-case`. Components: `PascalCase.tsx`, one exported component per
  file. Helpers: `camelCase.ts`. Tests sit beside the file as `*.test.ts(x)`.
- TypeScript **strict**. No `any` without a comment saying why. No non-null `!` to
  silence a real possibility.
- Follow the surrounding code. A change that looks like it belongs is a change the next
  person can maintain.

## Tests

Use the runners this repo already uses: **Vitest + React Testing Library** for units,
**Playwright** for end-to-end with **axe** for accessibility, **Lighthouse CI** for the
budgets in `nfr-budget.md`. Do not introduce a second runner for the same job. Every
script runs through `npm run <script>` so it works the same on Windows, Mac and CI.

**Standard script names.** Every agent and CI uses these names. When the project is
scaffolded, add them to `package.json` with exactly these names:

| Script | Runs |
|---|---|
| `dev` / `build` / `start` | `next dev` / `next build` / `next start` |
| `lint` | `next lint` (or ESLint directly) |
| `typecheck` | `tsc --noEmit` |
| `test` | Vitest, run once (not watch mode) |
| `test:e2e` | Playwright, including the axe checks (`tests/e2e/`) |
| `lighthouse` | Lighthouse CI against a production build |

## Fixtures and data

Synthetic. Never a real lead, a real customer name without written permission, or a
real employee in a screenshot. This is a privacy rule.

## Text and languages

Every visible string comes from content, not from deep inside a component, so a second
locale is possible later. No sentences built by concatenation. Dates, numbers and
currency (₹, Indian digit grouping) through `Intl`, with `en-IN` as the default locale.

---

## Branch discipline

*From `CLAUDE.md`.*

- **Work on a short-lived slice branch, land it on `dev`, and only push when the user
  says so.** Bring it into `dev` with a rebase and `git merge --ff-only`. **Confirm the
  branch and the folder before any git operation.**
- **Three stages, each step forward needs the user's explicit approval:** local
  (`npm run dev`) → `dev` (preview deployment) → `main` (production). Passing tests is
  not permission.
- **Never `git stash`, `git reset --hard`, `git checkout .`, `git clean`, `git add -A`
  or `git commit -a` in a shared checkout.** Stage by path.
- **Never commit to or open a pull request against `main` without an explicit
  instruction.**
- The change-process checklist runs **before** `git commit`, not after.

---

## 🚫 Production is off limits

*This is the hardest rule in the repo. Read it as a wall, not a guideline.*

- **Never deploy to production, promote a preview, or change production environment
  variables without the user's explicit approval for that specific action.**
- **Never change DNS.** `alvoraa.co` serves the **production HR app** today; a wrong
  record takes customers' HR system down, not just the website.
- **Never touch the HR app's repo, servers or domains from this repo.** A link to the
  app is the only connection.
- Host tokens and production secrets live in the host's dashboard and in git-ignored
  local files. **Never commit them, and never print them.**

If a task appears to require any of this, **stop and say so.**

---

## The repo will know things — read before asking

As these documents are created, read the relevant one before starting, and **tell the
user when your work contradicts one**:

| Document | Use it for |
|---|---|
| `CLAUDE.md` | The rules for every session |
| `.claude/context/product-context.md` | What we sell, to whom, and what we may claim |
| `.claude/context/nfr-budget.md` | The numbers to build and test against |
| `.claude/context/security-compliance-baseline.md` | Headers, forms, consent, privacy |
| `.claude/context/ux-learnings.md` | Design rules already learned |
| `docs/slices/` | What earlier slices decided, and why |
| `README.md` | How to run the site locally `[to be written by the first slice]` |
