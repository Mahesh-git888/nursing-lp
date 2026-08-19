"use client";

// Confirmation shown after a lead is submitted.
//
// This exists as its own page so Google Ads and Hiveminds have a stable URL to
// fire a conversion against, matching how the Unbounce pages work. Reaching it
// means the lead already reached ops, so a conversion here cannot be triggered
// by a failed or invalid submission.

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { trackLeadConversion } from "@/lib/ads";
import { pushDataLayerEvent } from "@/lib/gtm";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/nursing-contact";
import { CheckMini, Clipboard, Clock, HandHeart } from "@/components/nursing-icons";

const NEXT_STEPS = [
  {
    icon: Clock,
    title: "A health manager calls you",
    body: "They will ask about your parent's condition, routine, and the kind of support that would help most.",
  },
  {
    icon: Clipboard,
    title: "We match a trained caregiver",
    body: "Your health manager selects someone from Portea's network based on the condition, location, and schedule.",
  },
  {
    icon: HandHeart,
    title: "Placement and training at home",
    body: "The caregiver is introduced at home and trained on your parent's specific case before the routine begins.",
  },
];

export function ThankYou() {
  // StrictMode mounts effects twice in development. The ref keeps the
  // conversion to one fire per page view.
  const fired = useRef(false);
  const [page, setPage] = useState("");

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;

    const from = new URLSearchParams(window.location.search).get("from") ?? "main";
    setPage(from);

    // dataLayer first, so a GTM trigger can use it later without code changes.
    pushDataLayerEvent("generate_lead", { form_name: "nursing_lp", nursing_page: from });
    trackLeadConversion();
  }, []);

  return (
    <main className="flex min-h-screen flex-col bg-[var(--portea-cream)]">
      <nav className="border-b border-[var(--portea-line)] bg-white">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-5 py-3 sm:px-6 sm:py-3.5">
          <a href="https://www.portea.com" aria-label="Portea" className="flex shrink-0 items-center">
            <Image src="/portea-logo.svg" alt="Portea" width={112} height={27} priority className="h-6 w-auto sm:h-7" />
          </a>
          <a href={PHONE_HREF} className="text-sm font-semibold text-[var(--portea-teal-dark)]">
            {PHONE_DISPLAY}
          </a>
        </div>
      </nav>

      <div className="mx-auto flex w-full max-w-[720px] flex-1 flex-col justify-center px-5 py-12 sm:px-6 sm:py-16">
        <div className="rounded-2xl border border-[var(--portea-teal-line)] bg-white p-7 text-center shadow-[0_24px_50px_-30px_rgba(13,34,34,0.35)] sm:p-10">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--portea-teal-soft)] text-[var(--portea-teal-dark)]">
            <CheckMini className="h-8 w-8" />
          </span>

          <h1 className="mt-5 text-[1.75rem] leading-tight text-[var(--portea-ink)] sm:text-[2.2rem]">
            Thank you. We have your request.
          </h1>
          <p className="mx-auto mt-3 max-w-md text-[15.5px] leading-7 text-[var(--portea-ink-soft)]">
            A Portea health manager will call you shortly. If it is urgent, you can reach us right
            away on{" "}
            <a href={PHONE_HREF} className="font-semibold text-[var(--portea-teal-dark)]">
              {PHONE_DISPLAY}
            </a>
            .
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={PHONE_HREF} className="btn btn-primary px-7 py-3.5 text-[15px]">
              Call {PHONE_DISPLAY}
            </a>
            <Link href="/" className="btn btn-secondary px-7 py-3.5 text-[15px]">
              Back to home
            </Link>
          </div>
        </div>

        <section className="mt-9">
          <h2 className="text-center text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--portea-teal-dark)]">
            What happens next
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {NEXT_STEPS.map((s, i) => (
              <div key={s.title} className="group rounded-2xl border border-[var(--portea-line)] bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="icon-tile flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--portea-teal-soft)] text-[var(--portea-teal)]">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <span className="text-[12px] font-bold text-[var(--portea-muted)]">Step {i + 1}</span>
                </div>
                <h3 className="mt-3 text-[15px] font-semibold text-[var(--portea-ink)]">{s.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.7] text-[var(--portea-ink-soft)]">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Which page the lead came from, for anyone debugging the tag. */}
        <p className="mt-8 text-center text-[12px] text-[var(--portea-muted)]" data-nursing-page={page}>
          Portea Medical · India&apos;s largest home healthcare company
        </p>
      </div>
    </main>
  );
}
