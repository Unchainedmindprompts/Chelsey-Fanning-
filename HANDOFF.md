# Chelsey Fanning Website — Client Ownership & Engineering Handoff

Canonical production URL: **`https://chelseyfanning.com`** (`https://www.chelseyfanning.com` permanently `301`-redirects to bare `https://chelseyfanning.com`).

---

## 1. Single Source of Truth (`lib/business.ts`)

All owner-verified business facts live in **[`lib/business.ts`](./lib/business.ts)**:
- **Identity & Licensing:** Chelsey Fanning, `REALTOR®`, Idaho Real Estate Commission License **`SP47170`** (licensed since `2018`), brokered by **eXp Realty** (`https://www.exprealty.com`) and affiliated with **Lifestyle North Realty** (`https://lifestylenorthrealty.com`).
- **Contact & Service-Area Posture:** Phone `208-755-6079` (`+1-208-755-6079`), email `cfanning.realtor@gmail.com`, city-level `PostalAddress` (`Post Falls, ID 83854`, preserving Chelsey's no-street-address preference).
- **Live-Verified MLS/IDX Links (`IDX_SEARCH_URLS` & `SERVICE_AREAS`):** Direct city and regional search URLs on `https://chelseyfanning.exprealty.com` (verified active MLS inventory across Post Falls, Coeur d'Alene, Hayden, Rathdrum, and Spirit Lake).
- **Reviews (`content/testimonials.ts`):** Verbatim April 2026 Google review snapshot (`27` ratings) and dated Zillow snapshot (`5.0` from `13` reviews), kept strictly separate by platform.

Both React JSX pages, the unified per-route JSON-LD `@graph` builder (**[`lib/schema.ts`](./lib/schema.ts)**), and the Markdown content-negotiation layer (**[`lib/markdown.ts`](./lib/markdown.ts)**) read directly from `lib/business.ts`.

---

## 2. Contact Form Validation & Resend Email Delivery

- **Frontend Form:** [`app/contact/ContactForm.tsx`](./app/contact/ContactForm.tsx)
- **Shared Validation:** [`lib/inquiry-validation.ts`](./lib/inquiry-validation.ts) — requires **`name`** AND (**`phone`** OR **`email`**); `intent` and `message` are optional. Rejects CRLF header injection, unsafe URL schemes, malformed payloads, and hidden honeypot (`company`) bot fills.
- **API Endpoint:** [`app/api/contact/route.ts`](./app/api/contact/route.ts)
- **Required Vercel Environment Variables (Production):**
  - `RESEND_API_KEY` — Resend transactional API key (if unset in production, `/api/contact` returns HTTP `503` with Chelsey's direct phone and email fallback rather than silently dropping a lead).
  - `RESEND_FROM_EMAIL` — Verified sender on `chelseyfanning.com` (defaults to `Chelsey Fanning Website <inquiries@chelseyfanning.com>`).
  - `RESEND_TO_EMAIL` — Comma-separated recipient list (defaults to `cfanning.realtor@gmail.com`).

---

## 3. Adding Content (Articles or Service-Area Spokes)

1. **Add a Buyer/Seller Guide (`/blog/<slug>`):**
   - Create `content/blog/<slug>.mdx` with YAML frontmatter (`title`, `description`, `date`, `dateModified`, `category`, `tags`, `author`, `imageUrl` in `public/images/blog/`, `imageAlt`, and optional `faqs` whose `question` strings match visible `### ` headings verbatim).
   - Add the hero image dimensions to `IMAGE_DIMENSIONS` in `lib/business.ts` (if not `1440×810`).
   - Run `npm run prebuild` (`node scripts/sync-blog-markdown.mjs`) — `app/sitemap.ts`, `/blog`, and `lib/markdown.ts` pick up the new article automatically. Update `public/llms.txt` and `public/llms-full.txt` to list the new guide.
2. **Add a Service-Area Hub (`/areas/<slug>`):**
   - Test the target city's live IDX search URL on `chelseyfanning.exprealty.com` in a real browser first to verify `> 0` active listings.
   - Add the city entry to `SERVICE_AREAS` in `lib/business.ts`, create `app/areas/<slug>/page.tsx` using `buildPageGraph([...])` + `serializeJsonLd()`, and add its Markdown summary to `AREA_GUIDES` in `lib/markdown.ts`.

---

## 4. Verification Gates & Deployment Ownership

Run all automated quality gates before pushing to `main`:

```bash
npm test && npm run typecheck && npm run lint && npm run build
```

- **GitHub Repository:** `https://github.com/Unchainedmindprompts/Chelsey-Fanning-` (production branch: `main`).
- **Hosting & CDN:** Vercel (auto-deploys `main`; Next.js 16 `proxy.ts` + `next.config.ts` serve `Accept: text/markdown`, `.md` mirrors, `Vary: Accept`, `Link` discovery headers, and `/.well-known/agent.json`).
- **Domain & DNS:** `chelseyfanning.com` apex pointed to Vercel (`www.chelseyfanning.com` `301`-redirected to apex). Built for full client ownership with zero proprietary lock-in (`4` runtime npm dependencies: `next`, `react`, `react-dom`, `resend`).
