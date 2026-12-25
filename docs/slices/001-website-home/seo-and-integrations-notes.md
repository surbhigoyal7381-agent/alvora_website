# Slice 001 · Website home: SEO, blog and WhatsApp notes for the real build

Prototype: `prototype/prototype-v4.html` (8 Dec 2026). It shows these features working in one page. This note lists what changes when the Next.js site is built.

## 1 · SEO

The prototype uses `#blog` style addresses so it can run as one file. Search engines do not index those as separate pages. The live site must give every page its own server-rendered URL.

| Page | URL | Title (≤ 60 characters) | Structured data |
|---|---|---|---|
| Home | `/` | Alvoraa \| Performance & HR software for Indian companies | Organization, WebSite, SoftwareApplication (AggregateOffer in INR), FAQPage |
| Pricing | `/pricing` | Alvoraa pricing: plans by headcount | SoftwareApplication offers |
| Security | `/security` | Security and data protection \| Alvoraa | none |
| Blog list | `/blog` | HR blog for growing Indian companies \| Alvoraa | Blog |
| Blog post | `/blog/[slug]` | the post's SEO title | BlogPosting + BreadcrumbList |
| Blog admin | `/admin/blog` | not indexed | `noindex`, blocked in robots.txt, behind login |

Every page needs:
- a meta description of 120 to 160 characters
- a canonical URL
- Open Graph and Twitter tags, with a 1200×630 `og-image.png` per page or a default one

Build these with the Next.js Metadata API (`generateMetadata` for posts).

The site also needs:
- `src/app/sitemap.ts`, covering all pages and published posts with `lastModified`
- `src/app/robots.ts`, which blocks `/admin`
- an RSS feed at `/blog/rss.xml`
- `lang="en-IN"`
- one `<h1>` per page
- alt text on every image
- `next/image` and `next/font`
- Core Web Vitals within `nfr-budget.md`

Preview deployments must send `noindex`.

**Before go-live, confirm:**
- the website domain (`alvoraa.co` currently serves the app)
- the social handles; the prototype uses `alvoraa` on every network as a placeholder

## 2 · Blog and blog admin

The prototype admin saves posts in the browser only. The live site needs three things.

- **Storage.** There are two options:
  - **MDX files in the repo:** free and simple, but publishing needs a git commit.
  - **A headless CMS with its own editor:** for example Sanity, Strapi or Payload. No commit is needed, but there is a monthly cost and a new vendor.

  The user decides; see `product-context.md`, open questions.
- **Login and roles.** Admin publishes and deletes. Editor edits and publishes. Author writes drafts. The admin area is never public.
- **Publishing behaviour.**
  - Scheduled posts go live on their date (ISR or on-demand revalidation).
  - The sitemap and RSS update on publish.
  - The slug is unique and does not change after publishing. If it must change, add a 301 redirect.

The SEO checklist and Google preview in the prototype admin are part of the requirement.

## 3 · Enquiry form to WhatsApp (+91 76960 04555)

The prototype builds a `wa.me/917696004555?text=…` link with every field filled in. The visitor taps once, and WhatsApp opens with the message ready. **WhatsApp always needs the visitor to press send on a `wa.me` link.** Nothing can send it silently from the browser.

So that no enquiry is lost even when the visitor does not press send, the live form should also do this on submit:
1. Validate on the server (zod), with a rate limit and a honeypot field.
2. Send the enquiry to the sales number through the **WhatsApp Business Cloud API**. This needs:
   - a Meta Business account
   - a verified business number
   - an approved message template, because Meta allows only template messages to start a conversation
   - the access token kept in a server environment variable, never `NEXT_PUBLIC_`
3. Also email it, or save it to a CRM or sheet, as a backup.
4. Then show the `wa.me` button as a convenience.

The consent text must say that we will contact the visitor on WhatsApp (DPDP notice). The security and privacy agent writes the SEC and PRIV requirements for this form.

## 4 · Open items for the user

- Social media handles (real URLs)
- Website domain
- Blog storage choice: MDX or CMS
- WhatsApp Business API: is the number already on the WhatsApp Business Platform?
- The hosting claim "India" must match the real hosting before go-live (see `security-compliance-baseline.md`)
- Spelling: Alvoraa or Alvora (the logo says ALVORA)
