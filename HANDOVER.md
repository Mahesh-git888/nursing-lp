# Nursing funnel: handover and history

_Last updated: 13 Aug 2026._

> **This project moved out of the Care Plan codebase on 13 Aug 2026.**
> It now lives at `portea/nursing-lp` as a standalone site with its own git repo
> and its own Vercel project (`akshita-ganeshs-projects/nursing-lp`), destined
> for **nursing.portea.com**.
>
> The nursing pages, components, API route and theme CSS were **deleted from the
> Care_Plan repo** so the same content cannot run on two domains.
>
> **For how to run, configure and deploy it, read `README.md` first.** This file
> is the history: why the funnel exists, what the webhook expects, who owns what,
> and which decisions are still open. Paths and route names below refer to the
> old Care Plan layout unless stated otherwise. The routes are now `/`,
> `/elder-care`, `/dementia` and `/post-discharge`.

---

## 1. What this is and why it exists

Portea's sales team (Jyothi's side) wanted a landing funnel focused on **Nursing Attendants (NA) and Long-Term Nursing (LTN)**, not the managed "Care Plan" story that care.portea.com tells. Akshita approved building it and iterating after launch.

The concern raised: putting drastically different content on care.portea.com would create a trust and SEO problem. The agreed workaround: build a **separate NA/nurse funnel** in the **same codebase**, launched at the path **`/nursing`** now (no DNS needed), and later attach the subdomain **`nursing.portea.com`**. This keeps care.portea.com untouched (no lost leads), reuses all existing code, and is fine for SEO because this funnel is driven by **paid ads**, so it does not need organic authority.

Key rule the whole funnel follows: **every lead goes straight to the Portea Unbounce webhook (ubWebhook). No database, no admin dashboard for these pages.**

---

## 2. Repo, deployment, branches

- **Repo (current):** `portea/nursing-lp`. Was `portea/Care_Plan` (Next.js App Router, TypeScript, Tailwind v4). The site uses system fonts; the /nursing tree loads Fraunces + Poppins, scoped to itself (see section 7).
- **Vercel project:** `nursing-lp` under team `akshita-ganeshs-projects`. The `care-plan` project still serves care.portea.com and no longer contains any nursing code.
- **Deploy production:** `npx vercel --prod --yes` (GitHub auto-deploy is unreliable; use the CLI).
- **Deploy preview (safe, no prod impact):** `npx vercel --yes` — prints a preview URL. Each run makes a new URL.
- **Branch:** work is on `main`. Commit `git push origin main` separately from deploying.
- **Typecheck / build (run after every change):** `npx tsc --noEmit` then `npx next build`.

---

## 3. Current status

- **Committed on `main`:** the **main /nursing landing page** (commits `a182c4a` and `c0809e7`).
- **All 3 sub-pages are now BUILT** (`/nursing/elder-care`, `/nursing/dementia`, `/nursing/post-discharge`). Typecheck, lint, and `next build` all pass; all four routes prerender as static. **Not committed yet** and **not deployed yet.**
- **Live on PREVIEW only. NOT on production yet.** All /nursing deploys so far were `npx vercel --yes` (preview). To go live: push main, then `npx vercel --prod --yes`.
- All four /nursing routes are in the sitemap.

---

## 4. The source spec (design + copy)

Akshita provided a zip. It is the source of truth for copy and structure.

- **Zip:** `C:\Users\itsfo\Downloads\Portea (1).zip`
- **Unzipped to:** `C:\Users\itsfo\Downloads\_portea_lp\`
- **Contents:**
  - `na-nurse-lp-engineering-changelist.md` — the engineering spec (global changes + per-page changes). **Read this first when building the sub-pages.**
  - `na-nurse-lp.html` — reference design for the main LP (already implemented).
  - `elder-care.html`, `dementia.html`, `post-discharge.html` — reference designs for the 3 sub-pages (now implemented).

Global rules from the changelist (apply to every page):
- Logo links to `https://www.portea.com` (not care.portea.com).
- Only two CTAs everywhere: "Get a free assessment" (scrolls to form) and a call link. **The number is now 1800 121 2323, not the +91 91871 16003 the changelist specifies** (see section 14). No WhatsApp, no chatbot anywhere.
- Terminology: "care manager" becomes "health manager" throughout.
- No pricing references anywhere.
- Remove the "Right for you / Not for you" cards and the doctor-profile section on sub-pages.
- FAQ: "What does the health manager do?" is always the last FAQ.
- Footer: one line linking to portea.com. **Overridden:** replaced with a multi-column SEO footer at the user's request (see section 14).
- Form is the same 5-field form on every page (see section 6).

---

## 5. Files that make up the main /nursing page

All committed on `main`.

- `src/app/nursing/page.tsx` — server page. Sets metadata (title, description, keywords, canonical `/nursing`, OG + Twitter using `/nursing-hero.png`), renders the JSON-LD (MedicalBusiness/Service, FAQPage built from `NURSING_FAQS`, BreadcrumbList), includes a `<noscript>` block that forces reveal content visible when JS is off, and renders `<NursingLanding/>`.
- `src/components/nursing-landing.tsx` — the whole page UI (server component). Sections in order: sticky nav, hero, problem, how-it-works, caregiver types (5 cards), programs (4 cards with real photos), trust (stats + 2 testimonials), form section, FAQ (native `<details>`), final CTA, footer. **Exports `NURSING_FAQS`** which `page.tsx` uses for the FAQPage schema, so the visible FAQ and the schema never drift apart. All page copy lives here in small arrays at the top of the file.
- `src/components/nursing-lead-form.tsx` — the client form (5 fields). Posts to `/api/v1/nursing-intake`, captures attribution with `readAttribution()`, shows an inline success state, has the consent line. Phone validated with `isValidIndianMobile` from `@/lib/chatbot`.
- `src/components/nursing-icons.tsx` — duotone SVG icons (filled `.icon-fill` silhouette under stroke detail, all `currentColor`). Used for badges, problems, caregiver types, program tags. See section 7 for how the hover interaction works.
- `src/components/reveal.tsx` — client scroll-reveal wrapper. Uses IntersectionObserver, respects `prefers-reduced-motion`, and the content is always in the DOM so crawlers read it regardless of the animation.
- `src/app/api/v1/nursing-intake/route.ts` — POST handler. Validates name/phone/city, builds the Unbounce `data_json` payload, and posts to `SALES_WEBHOOK_URL`. No DB write.
- `public/nursing-hero.png` — the hero image (2752x1536, 16:9). The caregiver-with-elder photo.
- `src/app/globals.css` — added the `.reveal` / `.reveal-in` styles (search for "scroll-reveal").
- `src/app/sitemap.ts` — `/nursing` entry added.

### Files that make up the 3 sub-pages

- `src/components/nursing-subpage.tsx` — **the shared shell for all three sub-pages.** They are structurally identical and differ only in copy, so the layout lives here once. Exports the `NursingSubPageContent` type (the shape each page fills in) and `subPageLd()`, which builds the MedicalBusiness / FAQPage / BreadcrumbList JSON-LD from that same object. Sections in order: sticky nav (with sibling links, active page marked), hero (2-column, optional urgency banner), "Why Portea" 4 cards, how-it-works 4 steps, trust (2 testimonials + stats), form, FAQ, related-pages links, final CTA, footer.
- `src/app/nursing/elder-care/page.tsx`, `.../dementia/page.tsx`, `.../post-discharge/page.tsx` — one per route. Each holds **all of its own copy** in a single `content` object plus its metadata, and renders `<NursingSubPage content={content} />`. To change wording on a sub-page, edit only that file.
- Hero images (existing repo assets, no new files added): elder care `/elder-care-1.webp`, dementia `/dementia-2.png`, post-discharge `/post-discharge-1.png` (the hospital-bed-at-home shot, which matches "ready before your family member comes home" better than the blood-pressure photo used at first). The main LP's Post-Surgical card moved to `/post-discharge-home1.webp` so no photo appears twice in the funnel. **All eight images across the four pages are now unique.** `/post-discharge-2.png` is a surgical wound dressing: clinically accurate, but too graphic for a hero, so it stays on the ICU step-down card.
- `src/components/nursing-lead-form.tsx` — gained three **optional** props (`subtitle`, `cityPlaceholder`, `source`) so each page can set its own form copy. Defaults are unchanged, so the main /nursing page renders exactly as before.
- `src/components/nursing-landing.tsx` — the 3 matching program cards on the main LP now link to their sub-page (ICU step-down has no page, so that card stays static).
- `src/app/api/v1/nursing-intake/route.ts` — accepts an optional `source` field and prefixes `comments` with which page the lead came from, e.g. `Nursing LP (dementia) lead. Need: ... Duration: ...`. `source` is **allowlisted** in `SOURCE_LABELS`, so nothing arbitrary from the browser can reach the ops comments field. The webhook payload format is otherwise unchanged.
- GTM: `form_name` stays `"nursing_lp"` on every page so existing triggers keep firing; a new `nursing_page` parameter (`main` / `elder-care` / `dementia` / `post-discharge`) splits the funnel by page.
- `.claude/launch.json` — dev-server config so the local preview can be started by name. Not used in production.

### Files added by the 13 Aug retheme

- `src/app/nursing/layout.tsx` — loads Fraunces and Poppins and applies `.nursing-theme` to the whole `/nursing` tree.
- `src/components/nursing-footer.tsx` — the SEO footer (see section 14).
- `src/components/nursing-sticky-cta.tsx` — mobile-only bottom action bar.
- `src/lib/nursing-contact.ts` — **the single source of truth for the nursing phone number.** Change it here and it updates every page, the form, and the schema.
- `src/app/globals.css` — gained the `.nursing-theme` block (palette, fonts, `.icon-tile` interactions, `.accent-underline`, `.lift`).

---

## 14. The phone number and the SEO footer

### Phone number

The nursing funnel uses Portea's toll-free line, **1800 121 2323** (`tel:18001212323`), which is the number portea.com itself publishes. It replaced +91 91871 16003 across all four pages, the form's success and error states, the API route's error messages, and the MedicalBusiness schema.

The rest of care.portea.com still uses +91 91871 16003 through `src/lib/contact.ts`. That was left alone deliberately. The two numbers are now independent: `lib/nursing-contact.ts` for the nursing tree, `lib/contact.ts` for everything else.

**One known inconsistency.** The root `src/app/layout.tsx` emits a site-wide `MedicalBusiness` JSON-LD block carrying +91 91871 16003. On the nursing pages that sits alongside the page-level `MedicalBusiness` carrying 1800 121 2323, so a crawler sees two phone numbers for the same organisation. It is invisible to users and low-severity, but worth resolving: either give the nursing tree its own root schema, or accept the site-wide one as the organisation NAP and drop `telephone` from the page-level blocks.

### SEO footer

`nursing-footer.tsx` replaces the one-line footer the changelist originally specified. **This is a deliberate override of that global rule**, made at the user's request.

It is deliberately small: **10 links, only 3 distinct outbound destinations.** This is a paid nursing-attendant funnel, so the footer carries only what earns its place:

- Internal links to all four nursing pages, so they pass authority to each other. This is the main reason the footer exists.
- A NAP block (phone and email) that the page schema corroborates.
- A city list as plain text, not links, because Portea has no per-city page to point at. Linking them would create dead ends.
- portea.com (brand and copyright), privacy policy, terms.

**A first pass included columns for Portea's other services (physiotherapy, lab tests, medical equipment) plus company links and social icons, 27 links in total. That was cut back on request.** Those destinations are irrelevant to someone looking for a nursing attendant, they gave a visitor plenty of ways to leave before converting, and they leaked link equity out of the nursing cluster. **Do not add them back** without a reason. If you ever need the removed URLs, they were all read from portea.com's own live footer and are in this file's git history.

---

## 6. The lead webhook integration (critical)

The nursing route posts every lead to the **same ubWebhook** the care flow uses for paid leads. It is intentionally **self-contained** (it duplicates the proven format from `src/lib/forward-to-sales.ts`) so the nursing funnel is isolated from the care flow.

- **Endpoint:** the env var `SALES_WEBHOOK_URL`.
  - Production = `https://ops.portea.com/webservice/ubWebhook`
  - Preview/staging = `https://stage.ops.portea.com/webservice/ubWebhook`
  - Both are already set in Vercel (Production and Preview scopes).
- **Format (proven, do not change):** POST `application/x-www-form-urlencoded`, a single field `data_json` whose value is a JSON string where **every value is a single-element array**, e.g. `{"mobile":["9899817922"]}`.
- **Required by the endpoint:** `page_uuid` (must be non-empty; it is only an `empty()` check, any value passes) and `mobile`.
- **Fields we send:** page_uuid, name, mobile (10-digit), email "", gender "", city, service, category "sales", subcategory "general", brandId "1", page_type "general", page_name "care.portea.com Nursing", page_url, comments, unique_id_for_lead (random UUID), utm_source/medium/campaign/term/content, gclid, variant "nursing", otp_enabled "0", is_rtb "0", ticket_status "open", loadToDialer "1", promo_code "", terms.
- **otp_enabled=0** so the ops cron creates the lead without an OTP step. **loadToDialer=1** so the lead is auto-dialed by ops.
- **Flow on the ops side:** the webhook logs the lead as `pending`, then a cron every 2 minutes creates the ticket and pushes it to the dialer.
- **The 5 form fields map like this:** name, phone, city go to name/mobile/city. "What do you need?" and "For how long?" are combined into `comments` as `Need: X. Duration: Y.`.

### Two things to confirm with Loka (Sr SWE who owns ubWebhook)
1. **Service name.** We currently send a hardcoded `service = "12 Hr Nursing - Classic"` (a known-good ops service), because the consumer defaults any unrecognised service to "Physiotherapy". The actual "what do you need" choice is only in `comments`. Ask Loka for the exact ops service strings for Nursing Attendant / Nurse / Physiotherapist / Care Manager so we can send the right one. Override without code via env `SALES_SERVICE_NURSING`, or map per selection in `route.ts`.
2. **page_uuid.** We send `care-portea-com-nursing-lp`. Confirm that is acceptable, or get a registered one. Override via env `SALES_PAGE_UUID_NURSING`.

---

## 7. Design and content decisions

**The nursing pages were rethemed on 13 Aug 2026 to match portea.com rather than care.portea.com.** The palette, type, and footer structure below were sampled from portea.com's live DOM, so they are the real values rather than approximations.

- **Palette:** teal `#00979E` (dark `#00767C`) for accents, **orange `#F25922` for every primary CTA**, warm cream `#FAF7F1` for alternating sections, ink `#0D2222`, footer `#252835`. Defined once as `--portea-*` custom properties inside the `.nursing-theme` block in `globals.css`.
- **Type:** Fraunces (serif, 600) for headings, Poppins for body, both self-hosted through `next/font/google` in `src/app/nursing/layout.tsx`. The hero headline's accent half carries an orange underline, the way portea.com marks its own hero.
- **Scoping matters.** The theme and fonts are applied by `src/app/nursing/layout.tsx` and scoped to `.nursing-theme`. care.portea.com's own pages keep their system fonts and original teal `#0f9aa8`. **Do not move these into `:root`**, or you restyle the whole site.
- **Components reference `var(--portea-*)`, not hex literals.** To retheme, edit the `.nursing-theme` block only. The only remaining hard-coded hexes are the urgency banner and problem-icon reds, which are spec colours.
- **Program cards use real repo photos**, not emoji: `/dementia-1.webp`, `/post-discharge-1.png`, `/elder-care-2.png`, `/post-discharge-2.png`.
- **Icons** live in `nursing-icons.tsx` and are duotone: a soft filled silhouette (`.icon-fill`) under crisp stroke detail. They sit in 44px to 56px tiles and animate on hover or keyboard focus through the `.icon-tile` rules in `globals.css`, so the interaction is defined once instead of per icon. Adding an icon means giving it an `.icon-fill` layer and nothing else.
- **Mobile action bar:** `nursing-sticky-cta.tsx` pins the two allowed CTAs to the bottom of the screen below `lg` once the hero scrolls away. The footer carries `pb-24 lg:pb-8` to reserve space for it.
- **FAQ uses native `<details>`** so it works without JS and is fully crawlable.
- **Nav smooth-scroll** is plain anchor links plus `scroll-behavior: smooth` in globals.css (no JS needed).
- **Animations are subtle** fade-and-rise on scroll, disabled for reduced-motion, and never hide content from crawlers.

---

## 8. Open items and TODO (in priority order)

1. **Confirm the city count.** The changelist says "30+ cities" but we used **135+** on all four pages (to match care.portea.com and the reference HTML's own stats, which themselves said 135+ while the prose said 30+). Check with marketing. If it should be 30+, it appears in the `stats` array and the "Is Portea available in our city?" FAQ of each of the four page files.
2. **Confirm service-name mapping and page_uuid with Loka** (see section 6). Still outstanding, and it now covers four pages instead of one.
3. **Get Akshita's sign-off on the copy deviations from the changelist** (see section 9), and on the two deliberate overrides of its global rules: the multi-column SEO footer replacing the specified one-line footer, and the phone number change to 1800 121 2323.
4. **Resolve the duplicate MedicalBusiness phone number in schema** (see section 14).
5. **Ship to production.** Commit, push `main`, then `npx vercel --prod --yes`. All four pages go live under `care.portea.com/nursing`.
6. **Attach the subdomain** `nursing.portea.com` when ready: add it as a domain on the `care-plan` Vercel project and add a rewrite so its root serves the `/nursing` tree. (Optional; the path works fine without it.)
7. **Decide indexation intent.** All four /nursing pages are currently indexable and in the sitemap (good for SEO/GEO, which the user asked for). If marketing wants it paid-only and hidden from organic, add a `noindex` and remove it from the sitemap. Right now it is set to be found.

---

## 9. The 3 sub-pages: what was built, and where it deviates from the spec

All three are built per the changelist's "Page-specific changes": the specified hero copy, the four specified "Why Portea" cards, the specified how-it-works steps, the 6 specified FAQs with "What does the health manager do?" last, the post-discharge urgency banner in the exact spec colours, and the post-discharge stat swap ("2M+ patients" out, "100+ hospital partnerships" in). "Right for you / Not for you" and the doctor-profile sections are absent, as specified. All three reuse `NursingLeadForm` and `/api/v1/nursing-intake`, and all are in the sitemap.

**Five deliberate deviations. Each is a small revert if Akshita disagrees.**

1. **135+ cities, not 30+.** The changelist says 30+ but told engineering to validate the number first, and the reference HTML's own stat blocks say 135+. Used 135+ to match the main LP and care.portea.com. This is open item 1.
2. **Hero is 2-column with a photo.** The reference sub-pages are centred and image-free. Used the main LP's 2-column hero with an existing repo photo per page, so the four pages read as one funnel. Reverting means dropping the image block and centring the text.
3. **"Regularly" instead of fixed update cadences.** The reference promised "twice-a-week updates" in several places, which conflicts with the main LP's "every week" and with the standing rule against hard time promises in customer copy. Softened to "regular updates" / "every week". Post-discharge step 3 was also renamed from "Team ready by Day 1" to "Team ready for day one at home", which keeps the promise but stops it reading as a guaranteed SLA. **This one is worth a look:** "ready before discharge" is the page's whole value proposition, so if sales wants the harder wording back, that is a reasonable call to make deliberately.
4. **WhatsApp removed from an FAQ answer.** The elder-care reference FAQ said the health manager is "reachable on WhatsApp across time zones", which contradicts the changelist's own global rule to strip every WhatsApp reference. Rewritten to match the main LP's wording.
5. **Two negative-parallelism lines rewritten** ("Not dropped at your door", "Not whoever happens to be available") per the house copy rules.

**Additions not in the spec, all reversible:**
- The nav links to the sibling pages and back to `/nursing`, with the current page marked.
- A "Looking for something else?" block above the final CTA linking to the other three pages.
- The main LP's dementia / post-surgical / elder-care program cards now link to their sub-pages. These three exist purely so the pages are reachable and can pass link equity to each other; paid traffic lands directly on each page regardless.

---

## 10. Environment variables (Vercel, care-plan project)

- `SALES_WEBHOOK_URL` — already set. Prod = ops.portea.com/webservice/ubWebhook, Preview = stage.ops.portea.com/webservice/ubWebhook.
- Optional overrides for nursing (not set; code has safe defaults):
  - `SALES_SERVICE_NURSING` (default "12 Hr Nursing - Classic")
  - `SALES_PAGE_UUID_NURSING` (default "care-portea-com-nursing-lp")
  - `SALES_BRAND_ID` (default "1")
  - `SALES_WEBHOOK_TOKEN` (only if ops later requires an auth header)

Setting env vars: use the Vercel dashboard (the `vercel env add` CLI has silently saved blanks before). Any env change needs a redeploy to take effect.

---

## 11. How to test

Preview deploy, then open in an **incognito** window (attribution cookie is sticky):
- Load `/nursing`, `/nursing/elder-care`, `/nursing/dementia`, `/nursing/post-discharge`. Submit the form on at least one sub-page with your own 10-digit number, and confirm the ops comment reads `Nursing LP (<page>) lead.` so the per-page `source` is landing correctly.
- On preview it hits **stage** ops. Expect the inline "Thank you" state. `loadToDialer=1` means the stage dialer may call the number, so use your own.
- Ask Loka to confirm the lead moved from `pending` to a created ticket on the ops side (the webhook 200 only means it was logged).
- Check the hero and layout at desktop and mobile widths.

---

## 12. People

- **Akshita Ganesh** — Head of Managed Care. Approves scope, gives content notes. Owns the Vercel team.
- **Jyothi** — sales/ops lead whose team handles these leads; asked for the NA/LTN focus.
- **Loka sir** — Senior Software Engineer, owns the ubWebhook and the ops cron. Confirm service names and page_uuid with him.
- **Rama** — CTO. Signed off that the webhook payload should match what Unbounce already sends.
- **Mahesh** — developer on this.
- **Hiveminds (Mitali)** — paid-ads agency that will run the campaigns pointing at these pages.

---

## 13. Gotchas

- **`git push` may not deploy.** Deploy with `npx vercel --prod --yes`.
- **Files opened in Word/OneDrive lock them.** If a write fails with EBUSY, close the file or write to a new name.
- **Preview URLs change every deploy.** Do not hardcode them.
- **The nursing route has no DB.** If the webhook is down, the lead is lost (it logs an error and tells the user to call). Acceptable for now per the "no dashboard" decision; revisit if volume is high.
- **Keep the visible FAQ and the schema in sync** by always driving both from `NURSING_FAQS`.
- **The hero and program images were re-cropped on 13 Aug to remove a Gemini sparkle watermark** that sat in the bottom-right corner of all eight AI-generated photos. Each was cropped to 89% from the top-left and scaled back to its original pixel dimensions, so framing tightens slightly but every dimension and aspect ratio is unchanged and no layout moved. The same pass capped the long edge at 1920px, which took `public/` down by about 24MB (`nursing-hero.png` alone went from 9MB to 1MB). **Four of these images are also used by the live care.portea.com vertical pages and by the site-wide OG tag**, so they were improved there too. Originals are in git history if any crop needs redoing.
- **Any new image added to `public/` needs the same watermark check.** Crop the bottom-right corner and look before shipping.
- **Running `next build` then `next dev` makes every route 404 locally.** They share `.next`, and the dev server chokes on the production output. Fix: `rm -rf .next` and restart dev. This is a local-only issue and does not affect Vercel.
- **The `data_json` format is exact.** Do not switch it to a JSON body or drop the array-wrapping; the ops endpoint rejects anything else.
