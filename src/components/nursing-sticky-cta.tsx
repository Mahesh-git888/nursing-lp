"use client";

// Mobile-only action bar. Phones show one CTA at a time in the hero and then
// nothing until the form, which is a long way to scroll on a landing page, so
// this pins both actions to the bottom once the hero has scrolled away.
//
// Hidden at lg and above, where the sticky nav already carries both actions.
// It carries the same two CTAs the changelist allows and adds no new ones.

import { useEffect, useState } from "react";

import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/nursing-contact";

export function NursingStickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 620);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`nursing-sticky-cta fixed inset-x-0 bottom-0 z-50 flex gap-2.5 border-t border-[var(--portea-line)] bg-white/97 px-4 pt-2.5 backdrop-blur transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a
        href={PHONE_HREF}
        tabIndex={show ? 0 : -1}
        className="btn btn-secondary flex-1 whitespace-nowrap px-3 py-3 text-[14px]"
      >
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6.3 3.5h3l1.5 3.8-1.9 1.4a12 12 0 0 0 5.4 5.4l1.4-1.9 3.8 1.5v3a1.7 1.7 0 0 1-1.9 1.7A16.6 16.6 0 0 1 4.6 5.4 1.7 1.7 0 0 1 6.3 3.5z" />
        </svg>
        <span className="sr-only">Call Portea on </span>
        {PHONE_DISPLAY}
      </a>
      <a
        href="#form"
        tabIndex={show ? 0 : -1}
        className="btn btn-primary flex-1 whitespace-nowrap px-3 py-3 text-[14px]"
      >
        Free assessment
      </a>
    </div>
  );
}
