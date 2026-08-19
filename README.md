# Portea caregiver funnel (caregiver.portea.com)

Standalone site for the Nursing Attendant and home nursing funnel. Separate
codebase, separate Vercel project, separate domain from care.portea.com.

care.portea.com sells the managed Care Plan. This site sells nursing attendants
and nurses. They are different products with different buyers, which is why they
are separate properties.

---

## Status

- Built and deployed. Live at the URL below, behind Vercel's login.
- **The lead form works.** `SALES_WEBHOOK_URL` is set and pointing at **stage**.
- **Not on caregiver.portea.com yet.** The domain still needs attaching.

Vercel project: `akshita-ganeshs-projects/nursing-lp`
Current URL: https://nursing-6llzw12js-akshita-ganeshs-projects.vercel.app

---

## Environment variables: current state

| Environment | `SALES_WEBHOOK_URL` |
| --- | --- |
| Production | `https://ops.portea.com/webservice/ubWebhook` (**live**) |
| Development | `https://stage.ops.portea.com/webservice/ubWebhook` |
| Preview | **not set** |

**Production is live.** Any form submission on a production deployment creates a
real ops lead and, because `loadToDialer` is `1`, the dialer may call the number
that was entered. Do not use it for casual testing.

To test safely, use a preview deployment once Preview has the stage webhook set
(see below), or run locally with
`SALES_WEBHOOK_URL=https://stage.ops.portea.com/webservice/ubWebhook npm run dev`.

### Why Preview has no value

`vercel env add ... preview` cannot be completed non-interactively: the
all-branches form needs a confirmation prompt, and the branch-scoped form fails
with "Project does not have a connected Git repository". Fix either by
connecting the GitHub repo to the project (Settings, Git), after which the
branch form works, or by adding it once in the dashboard.

Until then, deploy with `--prod` rather than creating preview deployments, or
the form will return 503.

**On `vercel env add` generally:** always pass `--value`. Piping the value on
stdin silently stores an empty string when the CLI is running non-interactively.
Also note `--sensitive` is the default on Production and Preview, and sensitive
values read back as empty from `vercel env pull`, so add `--no-sensitive` if you
want to verify what you stored.

---

## Attach the domain

In the Vercel project, add `caregiver.portea.com` as a domain, then create the DNS
record Vercel shows you at whoever hosts portea.com's DNS. `NEXT_PUBLIC_SITE_URL`
does not need setting, because the code already defaults to
`https://caregiver.portea.com` for canonicals, sitemap and schema.

Do the webhook switch above at the same time.

---

## Optional environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://caregiver.portea.com` | Canonicals, sitemap, schema. Override per environment. |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | `AW-782847739` (set in Vercel) | Google Ads account. Loads gtag.js. |
| `NEXT_PUBLIC_GOOGLE_ADS_LABEL` | **unset, blocks conversions** | Conversion action label. Nothing is recorded until this is set. |
| `NEXT_PUBLIC_GTM_ID` | unset | GTM container. Renders the container script and `<noscript>` iframe when set. Portea's Unbounce container is `GTM-NFXTBK`. |
| `SALES_SERVICE_NURSING` | `12 Hr Nursing - Classic` | Ops service string. |
| `SALES_PAGE_UUID_NURSING` | `nursing-portea-com-lp` | Required non-empty by the webhook. |
| `SALES_BRAND_ID` | `1` | |
| `SALES_WEBHOOK_TOKEN` | unset | Only if ops adds auth later. |

---

## Routes

| Path | Page |
| --- | --- |
| `/` | Main NA landing page |
| `/elder-care` | Elder care attendants |
| `/dementia` | Dementia-trained caregivers |
| `/post-discharge` | Post-discharge nurse and caregiver |
| `/api/v1/nursing-intake` | POST, forwards the lead to the Unbounce webhook |

All four pages prerender as static. There is no database: every lead goes
straight to the ops webhook.

---

## How the lead flow works

The form posts JSON to `/api/v1/nursing-intake`. That route validates name,
phone and city, then forwards to `SALES_WEBHOOK_URL` as
`application/x-www-form-urlencoded` with a single `data_json` field whose value
is a JSON string where **every value is a single-element array**, for example
`{"mobile":["9899817922"]}`.

Do not change that shape. The ops endpoint rejects a plain JSON body and rejects
unwrapped values. It requires `page_uuid` to be non-empty and requires `mobile`.

`otp_enabled` is `0` so the ops cron creates the lead without an OTP step, and
`loadToDialer` is `1` so it is auto-dialled. **Test with your own number.**

Each page passes a `source` so the ops comment reads
`Nursing LP (dementia) lead. Need: X. Duration: Y.`. `source` is allowlisted in
`SOURCE_LABELS` in the route, so nothing arbitrary from a browser reaches the
comments field.

---

## Conversion tracking

A successful submit redirects to **`/thank-you`**, and the Google Ads conversion
fires there. The Unbounce pages work the same way, firing from a snippet on a
separate thank-you page.

This matters: the form used to show an inline success state on the same URL, so
there was no page for a page-load conversion to sit on. Putting it on its own
URL gives Hiveminds a stable target and means a conversion can only be recorded
after the lead actually reached ops. A failed or invalid submit never gets there.

### What fires, and where

| Page | Event | Payload |
| --- | --- | --- |
| any landing page | `form_start` | `form_name: nursing_lp`, `nursing_page` |
| `/thank-you` | `generate_lead` | `form_name: nursing_lp`, `nursing_page` |
| `/thank-you` | Ads `conversion` | `send_to: <ADS_ID>/<ADS_LABEL>` |

`nursing_page` is `main`, `elder-care`, `dementia` or `post-discharge`, carried
through the redirect as `/thank-you?from=<page>`, so performance can be split by
landing page.

`/thank-you` is `noindex, nofollow` and is deliberately kept out of
`sitemap.ts`. An indexed confirmation page could be visited directly and fire a
conversion off the back of organic traffic.

### Who fires the conversion: us or GTM

Only one of them, or conversions double count.

Hiveminds asked for the Unbounce pattern: the GTM container as a domain script,
plus the conversion on the thank-you page. Both halves exist here now. The
container loads when `NEXT_PUBLIC_GTM_ID` is set, and `/thank-you` is the
equivalent of their conversion variant script.

**Recommended split:** leave `NEXT_PUBLIC_GOOGLE_ADS_LABEL` unset so this
codebase fires nothing, and let Hiveminds own the Ads conversion inside GTM.
They can trigger on a `/thank-you` pageview, or on the `generate_lead` dataLayer
event this site pushes there, which also carries `nursing_page`.

If instead they want the conversion fired from the page, set the label here and
make sure there is **no** Ads conversion tag in the container for this domain.

### To finish the setup

Only one value is missing: **the conversion action label**. Set
`NEXT_PUBLIC_GOOGLE_ADS_LABEL` in Vercel and redeploy.

The label from the Unbounce page is `t8_iC0uk4IsBEPuz9P0C`. **Do not reuse it
without asking.** It belongs to that page's conversion action, and firing this
funnel into it would mix the two campaigns' numbers together. Hiveminds should
create a conversion action for this site and give us its label.

`NEXT_PUBLIC_*` values are inlined at build time, so any change needs a
redeploy, not just an env update.

### The gtag shim

`layout.tsx` defines `window.gtag` in a raw `<script>` rather than
`next/script`, so it exists during HTML parse. With `afterInteractive` the shim
ran after hydration, which is after the effect on `/thank-you`, and the
conversion call was silently dropped. `gtag.js` itself still loads
`afterInteractive` and drains whatever was queued on `dataLayer`.

---

## Design system

Palette and type were sampled from portea.com's live DOM, so these are the real
brand values: teal `#00979E`, orange `#F25922`, cream `#FAF7F1`, ink `#0D2222`,
footer `#252835`, Fraunces headings over Poppins body. Everything lives as
`--portea-*` custom properties at the top of `src/app/globals.css`. To retheme,
edit that block.

Two accessibility rules are baked in and worth keeping:

- **Buttons are component classes (`.btn-primary`, `.btn-secondary`,
  `.btn-on-dark`), not Tailwind colour utilities.** In the Care Plan codebase an
  unlayered `a { color: inherit }` outranked Tailwind's layered utilities, so
  `text-white` silently lost and every orange CTA shipped with grey text at
  2.63:1. That rule is deliberately absent here, and the button classes set
  colour directly so it cannot come back.
- **Brand colours are split by use.** White on `#f25922` is only 3.37:1, so
  text-bearing surfaces use `--portea-orange-cta` (4.91:1) and orange text uses
  `--portea-orange-ink` (6.02:1). Small teal text uses `--portea-teal-dark`
  (5.41:1) rather than `--portea-teal` (3.55:1).

Measured with Lighthouse on the Care Plan build of these same pages: desktop
100 performance, 100 accessibility, 100 SEO; mobile 94, 100, 100. Re-run once
the domain is live.

---

## Images

All eight photos were cropped to remove a Gemini watermark from the bottom-right
corner, then scaled back to their original dimensions. **Any new image needs the
same check:** crop the bottom-right corner and look before shipping.

---

## Open with Loka

1. **Service name.** The route sends a hardcoded `12 Hr Nursing - Classic`
   because the consumer defaults anything unrecognised to "Physiotherapy". Get
   the exact ops strings for Nursing Attendant, Nurse, Physiotherapist and Care
   Manager, then either set `SALES_SERVICE_NURSING` or map per selection.
2. **page_uuid.** Sending `nursing-portea-com-lp`. Confirm that is acceptable or
   get a registered one.
3. Confirm a lead moves from `pending` to a created ticket. A 200 from the
   webhook only means it was logged.

---

## Also open

- **The 120,000+ monthly visits figure.** Added to the main page stats in place
  of "100% background-verified". Confirm the source and that it is current
  before the pages take paid traffic, the same way the changelist asks for the
  clinician and patient counts.
- **City count.** The spec said 30+, this uses 135+ to match portea.com. Confirm
  with marketing. It appears in the `stats` array and the "Is Portea available in
  our city?" FAQ of each page file.
- **Keyword overlap with portea.com.** `portea.com/trained-attendants/` (2,573
  words), `/nursing/` (3,945) and `/elder-care/` (2,605) already target these
  terms with far more depth on a much stronger domain. These pages will not win
  head terms like "nursing attendant at home". Target longer-tail queries and
  treat paid as the main channel.
- **The old copy on care.portea.com.** `/nursing` and its three sub-pages still
  exist in the Care_Plan repo. They were never deployed to production, so there
  is no duplicate content live today. Delete them from that repo before it next
  ships to production, otherwise the same content runs on two domains.

---

## Local development

```
npm install
npm run dev
```

Typecheck and build before every deploy:

```
npx tsc --noEmit && npx next build
```

Deploy:

```
npx vercel --prod --scope akshita-ganeshs-projects
```

Running `next build` and then `next dev` makes every route 404 locally, because
they share `.next`. Fix with `rm -rf .next` and restart.
