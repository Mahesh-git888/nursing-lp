# Portea Nursing funnel (nursing.portea.com)

Standalone site for the Nursing Attendant and home nursing funnel. Separate
codebase, separate Vercel project, separate domain from care.portea.com.

care.portea.com sells the managed Care Plan. This site sells nursing attendants
and nurses. They are different products with different buyers, which is why they
are separate properties.

---

## Status

- Built and deployed. Live at the URL below, behind Vercel's login.
- **The lead form works.** `SALES_WEBHOOK_URL` is set and pointing at **stage**.
- **Not on nursing.portea.com yet.** The domain still needs attaching.

Vercel project: `akshita-ganeshs-projects/nursing-lp`
Current URL: https://nursing-6llzw12js-akshita-ganeshs-projects.vercel.app

---

## Environment variables: current state

| Environment | `SALES_WEBHOOK_URL` |
| --- | --- |
| Production | `https://stage.ops.portea.com/webservice/ubWebhook` |
| Development | `https://stage.ops.portea.com/webservice/ubWebhook` |
| Preview | **not set** |

Production points at **stage on purpose**, because no custom domain is attached
yet, so this project's "production" is really the review environment. Nothing
here can create a real ops lead.

### Before attaching the domain, switch it to live ops

This is the one step that loses leads if it is missed. Real traffic hitting a
stage webhook means the leads are never created for sales.

```
vercel env rm SALES_WEBHOOK_URL production --yes --scope akshita-ganeshs-projects
vercel env add SALES_WEBHOOK_URL production --value "https://ops.portea.com/webservice/ubWebhook" --no-sensitive --force --yes --scope akshita-ganeshs-projects
```

Then redeploy, because environment changes only apply to new deployments.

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

In the Vercel project, add `nursing.portea.com` as a domain, then create the DNS
record Vercel shows you at whoever hosts portea.com's DNS. `NEXT_PUBLIC_SITE_URL`
does not need setting, because the code already defaults to
`https://nursing.portea.com` for canonicals, sitemap and schema.

Do the webhook switch above at the same time.

---

## Optional environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://nursing.portea.com` | Canonicals, sitemap, schema. Override per environment. |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | unset | Google Ads conversion tag. No tag loads until this is set. |
| `NEXT_PUBLIC_GTM_ID` | unset | GTM container. No container loads until this is set. |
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
