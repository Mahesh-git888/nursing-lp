// Continuously scrolling testimonials.
//
// Pure CSS, so this stays a server component and ships no JavaScript. The track
// holds the list twice and slides from 0 to -50%, which puts it back exactly
// where it started, so the loop is seamless and never needs a click.
//
// The second copy is aria-hidden, so screen readers announce each testimonial
// once rather than twice.
//
// Hovering pauses the row and lifts the hovered card, so the scene icon and the
// card react together. Under prefers-reduced-motion the animation is dropped,
// the clones are hidden, and the row becomes a normal horizontal scroller.
//
// Takes any number of items. Adding a testimonial means appending to the array
// on the page; the duration scales with the count so the speed stays constant.

import {
  SceneBedside,
  SceneWalker,
  SceneSeated,
  ScenePersonalCare,
} from "@/components/nursing-icons";

export type Testimonial = { quote: string; source: string };

/** Seconds each card spends crossing the viewport. Higher is slower. */
const SECONDS_PER_CARD = 14;

// Cycled by position so a page always gets a mix rather than one repeated
// picture. Each is a care scene: bedside nursing, mobility support, sitting
// with someone, and daily personal care.
const SCENES = [SceneBedside, SceneWalker, SceneSeated, ScenePersonalCare];

function Card({ t, i, hidden }: { t: Testimonial; i: number; hidden?: boolean }) {
  const Scene = SCENES[i % SCENES.length];
  return (
    <figure aria-hidden={hidden} className="group w-[300px] shrink-0 sm:w-[380px]">
      <div className="lift relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--portea-teal-line)] bg-white p-6 text-left shadow-[0_10px_30px_-22px_rgba(13,34,34,0.45)] hover:border-[var(--portea-teal)] hover:shadow-[0_22px_45px_-24px_rgba(13,34,34,0.4)] sm:p-7">
        {/* Oversized quote mark, decorative only. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 right-4 select-none font-[var(--font-display)] text-[5.5rem] leading-none text-[var(--portea-teal-soft)] transition-colors duration-300 group-hover:text-[var(--portea-teal-line)]"
        >
          &rdquo;
        </span>

        <span className="icon-tile relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--portea-teal-soft)] text-[var(--portea-teal-dark)]">
          <Scene className="h-9 w-9" />
        </span>

        <blockquote className="relative mt-4 text-[14.5px] italic leading-[1.8] text-[var(--portea-ink-soft)]">
          {t.quote}
        </blockquote>

        <figcaption className="mt-auto flex items-center gap-2 pt-4 text-[13px] font-semibold text-[var(--portea-teal-dark)]">
          <span className="h-px w-5 bg-[var(--portea-teal-line)]" aria-hidden="true" />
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
        className="testimonial-track flex items-stretch gap-5 py-2"
        style={{ ["--marquee-duration" as string]: `${items.length * SECONDS_PER_CARD}s` }}
      >
        {items.map((t, i) => (
          <Card key={t.source} t={t} i={i} />
        ))}
        {items.map((t, i) => (
          <Card key={`clone-${t.source}`} t={t} i={i} hidden />
        ))}
      </div>
    </div>
  );
}
