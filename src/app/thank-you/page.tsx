import type { Metadata } from "next";

import { ThankYou } from "@/components/thank-you";

// noindex: a confirmation page has no business in search results, and letting
// it be indexed would let a stray visit fire a conversion. It is also kept out
// of sitemap.ts for the same reason.
export const metadata: Metadata = {
  title: { absolute: "Thank you | Portea" },
  description: "Your request has reached Portea. A health manager will call you shortly.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return <ThankYou />;
}
