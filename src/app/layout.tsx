import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Fraunces, Poppins } from "next/font/google";

import { Attribution } from "@/components/attribution";
import { GTM_ID } from "@/lib/gtm";
import { SITE_URL } from "@/lib/seo";

import "./globals.css";

// Fraunces for headings, Poppins for body, matching portea.com. next/font
// self-hosts both, so there is no request to Google and no layout shift.
// Fraunces is a variable font. Weight comes from the wght axis, and SOFT/WONK
// are requested explicitly so they can be controlled. WONK is Fraunces' own
// "quirky letterform" axis: left at its default it swaps in a splayed f and a
// curled g that read as a rendering fault at heading sizes. globals.css pins
// WONK to 0. Normal style only, since the hero accent uses `not-italic`.
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal"],
  display: "swap",
  variable: "--font-fraunces",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

// Google Ads conversion tag. Only loads when the id is configured, so preview
// and local runs stay clean.
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || "";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nursing Attendants and Nurses at Home | Portea",
    template: "%s | Portea",
  },
  description:
    "Hire a background-verified nursing attendant or nurse for care at home. Trained on your parent's condition and managed by a dedicated health manager, in 135+ Indian cities.",
  applicationName: "Portea Nursing",
  authors: [{ name: "Portea Medical", url: "https://www.portea.com" }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

/** Organisation-level schema. Declared once here rather than per page, so the
    site publishes exactly one phone number and one identity. */
const organisationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Portea Medical",
  url: SITE_URL,
  logo: `${SITE_URL}/portea-logo.svg`,
  telephone: "1800 121 2323",
  parentOrganization: { "@type": "Organization", name: "Portea Medical", url: "https://www.portea.com" },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-1800-121-2323",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${poppins.variable}`}>
      <body>
        {/* Reveal animations are progressive enhancement. With JS off the
            content must still be visible, so force it. */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>

        {children}
        <Attribution />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationLd) }}
        />

        {/* GTM container, the same role as the "Google Tag Manager" domain
            script on the Unbounce pages. Inert until NEXT_PUBLIC_GTM_ID is set.
            The shim below already created window.dataLayer, so anything pushed
            before the container loads is still picked up. */}
        {GTM_ID ? (
          <>
            <Script id="gtm-container" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
            </Script>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
                title="Google Tag Manager"
              />
            </noscript>
          </>
        ) : null}

        {ADS_ID ? (
          <>
            {/* The gtag shim is a raw <script>, not next/script, so it runs
                during HTML parse. next/script's afterInteractive would define
                window.gtag only after hydration, and /thank-you fires its
                conversion in an effect that runs before that, so the call was
                being dropped. gtag.js still loads afterInteractive and drains
                whatever the shim queued on dataLayer. */}
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ADS_ID}');`,
              }}
            />
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`}
              strategy="afterInteractive"
            />
          </>
        ) : null}
      </body>
    </html>
  );
}
