"use client";

// Rotating testimonials.
//
// Every slide stays in the DOM and is only moved offscreen by a transform, so
// crawlers and AI engines read all of them regardless of which one is showing.
//
// The loop runs continuously and always resumes on its own. It pauses only
// while the pointer is over it, while a keyboard user is tabbed into it, or
// while the tab is in the background. Clicking a dot or arrow does not stop it:
// an earlier version paused on any focus, which meant one click left the button
// focused and the rotation never restarted.
//
// Takes any number of items. Adding a testimonial means appending to the array
// on the page; nothing here needs changing.

import { useCallback, useEffect, useRef, useState } from "react";

import { HandHeart } from "@/components/nursing-icons";

export type Testimonial = { quote: string; source: string };

const AUTOPLAY_MS = 7000;

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animate, setAnimate] = useState(true);
  const regionRef = useRef<HTMLDivElement | null>(null);

  const count = items.length;
  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  // Respect the reduced-motion preference: no sliding, no autoplay.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setAnimate(!mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Pause while the tab is in the background so it does not silently advance.
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (count < 2 || paused || !animate) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [count, paused, animate]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
  }

  if (count === 0) return null;

  return (
    <div
      ref={regionRef}
      className="mx-auto mt-9 max-w-[760px] sm:mt-10"
      role="group"
      aria-roledescription="carousel"
      aria-label="What families say about their caregiver"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      // Only a keyboard focus pauses. A mouse click on a dot leaves the button
      // focused, and pausing on that would stop the loop for good.
      onFocusCapture={(e) => {
        if ((e.target as HTMLElement).matches?.(":focus-visible")) setPaused(true);
      }}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={onKeyDown}
    >
      <div className="overflow-hidden rounded-2xl">
        <div
          className="flex"
          style={{
            transform: `translateX(-${index * 100}%)`,
            transition: animate ? "transform 600ms cubic-bezier(0.4, 0, 0.2, 1)" : "none",
          }}
        >
          {items.map((t, i) => (
            <figure
              key={t.source}
              className="w-full shrink-0 px-0.5"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
            >
              <div className="flex h-full flex-col rounded-2xl border border-[var(--portea-line)] bg-[var(--portea-cream)] p-6 text-left sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[var(--portea-teal)]">
                  <HandHeart className="h-7 w-7" />
                </span>
                <blockquote className="mt-5 text-[15px] italic leading-[1.85] text-[var(--portea-ink-soft)] sm:text-[16px]">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 text-[13px] font-semibold text-[var(--portea-teal-dark)]">
                  {t.source}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>

      {count > 1 ? (
        <div className="mt-5 flex items-center justify-center gap-4">
          <CarouselButton label="Previous testimonial" onClick={() => go(index - 1)} d="M14.5 5.5L8 12l6.5 6.5" />

          <div className="flex items-center gap-2">
            {items.map((t, i) => (
              <button
                key={t.source}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show testimonial ${i + 1} of ${count}`}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all ${
                  i === index
                    ? "w-6 bg-[var(--portea-teal)]"
                    : "w-2.5 bg-[var(--portea-teal-line)] hover:bg-[var(--portea-teal)]"
                }`}
              />
            ))}
          </div>

          <CarouselButton label="Next testimonial" onClick={() => go(index + 1)} d="M9.5 5.5L16 12l-6.5 6.5" />
        </div>
      ) : null}
    </div>
  );
}

function CarouselButton({ label, onClick, d }: { label: string; onClick: () => void; d: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--portea-teal-line)] bg-white text-[var(--portea-teal-dark)] transition hover:border-[var(--portea-teal)] hover:bg-[var(--portea-teal-soft)]"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
    </button>
  );
}
