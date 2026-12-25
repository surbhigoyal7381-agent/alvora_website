# Alvora marketing website

Next.js (App Router) + TypeScript + Tailwind CSS. Rules for working on this repo are in `CLAUDE.md`.

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

**Note for this Windows PC:** company policy blocks Next.js's native compiler. The scripts therefore use `--webpack` and the WebAssembly compiler. `scripts/setup-wasm.mjs` runs after `npm install` and copies the WebAssembly compiler where Next.js looks for it. On a normal machine or on the host this changes nothing. The "Application Control policy has blocked this file" warnings in the build output are expected.

## Environment variables

| Name | Needed | What for |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | The public address. Used for canonical links, the sitemap and social previews |
| `ADMIN_PASSWORD` | For the blog admin | Password for `/admin/blog` |
| `ADMIN_SESSION_SECRET` | For the blog admin | 32+ random characters that sign the login cookie |
| `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_TEMPLATE_NAME`, `WHATSAPP_TEMPLATE_LANG` | Optional | Sends each enquiry straight to sales through the WhatsApp Business Cloud API |
| `NOINDEX` | Optional | Set to `1` on preview deployments so search engines skip them |

Never commit `.env.local` or put a secret in a `NEXT_PUBLIC_` variable.

## Where things live

- Site-wide content (nav, contact number, social links, plans, prices, modules, FAQs): `src/lib/site.ts`
- Pages: `src/app/` — home, product, pricing, security, about, contact, blog, privacy, terms
- Pictures: files in `public/images/`, listed once in `src/lib/images.ts` and shown by `src/components/Picture.tsx`. To use a real photo, replace the file (or change its `src`) and update its `alt` text. The current pictures are drawn illustrations standing in for real photos
- Blog posts: one JSON file each in `content/blog/`
- Blog admin: `/admin/blog`. It is not linked from the public site; staff open the address directly

## Enquiry form and WhatsApp

1. The form is checked on the server: required fields, a 10-digit Indian mobile number, consent, a hidden trap field for bots, and at most 5 enquiries per 10 minutes from one address.
2. The visitor then sees an "Open WhatsApp and send" button. It opens a chat with +91 76960 04555 with all the details already typed in. **The visitor still has to press send.**
3. If the `WHATSAPP_*` variables are set, the server also sends the enquiry to sales through the WhatsApp Business Cloud API, so nothing is lost when the visitor does not press send. This needs a Meta business account and an approved message template with one text field. Without the variables this step is skipped.

## Blog admin and storage

Posts are saved as JSON files in `content/blog/`. **This only works on a server with a writable disk** (a VPS, or `npm run start` on your own machine). On Vercel and similar hosts the disk is read-only, so saving from the admin will fail. In that case, either add posts as files through git, or move posts to a database or headless CMS before launch.

## Before going live

- Real social media links in `src/lib/site.ts` (placeholders now)
- Confirm the domain (`alvoraa.co` currently hosts the app)
- Legal review of `/privacy` and `/terms`, and a named grievance officer
- Real customer logos (placeholders now)
- Approve the prices
