// Continuously scrolling testimonials.
//
// Pure CSS, so this stays a server component and ships no JavaScript. The track
// holds the list twice and slides from 0 to -50%, which puts it back exactly
// where it started, so the loop is seamless and never needs a click.
//
// The second copy is aria-hidden, so screen readers announce each testimonial
// once rather than twice.
//
// Hovering pauses it, since the quotes are long and one sliding away mid
// sentence is annoying. Under prefers-reduced-motion the animation is dropped
// entirely and the row becomes a normal horizontal scroller.
//
// Takes any number of items. Adding a testimonial means appending to the array
// on the page; the duration scales with the count so the speed stays constant.

import { HandHeart } from "@/components/nursing-icons";

export type Testimonial = { quote: string; source: string };

/** Seconds each card spends crossing the viewport. Higher is slower. */
const SECONDS_PER_CARD = 14;

function Card({ t, hidden }: { t: Testimonial; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden}
      className="w-[300px] shrink-0 sm:w-[380px]"
    >
      <div className="flex h-full flex-col rounded-2xl border border-[var(--portea-line)] bg-[var(--portea-cream)] p-6 text-left sm:p-7">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--portea-teal)]">
          <HandHeart className="h-6 w-6" />
        </span>
        <blockquote className="mt-4 text-[14.5px] italic leading-[1.8] text-[var(--portea-ink-soft)]">
          {t.quote}
        </blockquote>
        <figcaption className="mt-auto pt-4 text-[13px] font-semibold text-[var(--portea-teal-dark)]">
          {t.source}
        </figcaption>
      </div>
    </figure>
  );
}

export function TestimonialMarquee({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;

  return (
    <div
      className="testimonial-viewport mt-9 sm:mt-10"
      role="group"
      aria-roledescription="carousel"
      aria-label="What families say about their caregiver"
    >
      <div
        className="testimonial-track flex items-stretch gap-5"
        style={{ ["--marquee-duration" as string]: `${items.length * SECONDS_PER_CARD}s` }}
      >
        {items.map((t) => (
          <Card key={t.source} t={t} />
        ))}
        {items.map((t) => (
          <Card key={`clone-${t.source}`} t={t} hidden />
        ))}
      </div>
    </div>
  );
}
