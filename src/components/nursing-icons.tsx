// Duotone icons for the nursing pages.
//
// Each icon is two layers: a soft filled silhouette (.icon-fill) that carries
// the tint, and crisp stroke detail on top. The fill brightens and the whole
// tile lifts when the surrounding .group is hovered or focused, driven by the
// .icon-tile rules in globals.css, so the interaction is defined once rather
// than repeated per icon.
//
// Drawn on a 24-unit grid with real anatomy rather than generic glyphs: the
// nurse icon has a cap and a stethoscope, the dementia icon has a head profile
// with a memory spiral, the wound-care icon has a dressing pad with tape.
// Sized by the caller with a className.

type P = { className?: string };

const base = (className?: string) => ({
  className,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  xmlns: "http://www.w3.org/2000/svg",
});

/* Shield with a check: background verification. */
export const ShieldCheck = ({ className }: P) => (
  <svg {...base(className)}>
    <path className="icon-fill" fill="currentColor" stroke="none" d="M12 2.6l8 3.4v5.2c0 5-3.4 8.6-8 10.2-4.6-1.6-8-5.2-8-10.2V6l8-3.4z" />
    <path d="M12 2.6l8 3.4v5.2c0 5-3.4 8.6-8 10.2-4.6-1.6-8-5.2-8-10.2V6l8-3.4z" />
    <path d="M8.4 12.1l2.5 2.5 4.7-4.9" />
  </svg>
);

/* Graduation cap over an open book: condition-specific training. */
export const GradCap = ({ className }: P) => (
  <svg {...base(className)}>
    <path className="icon-fill" fill="currentColor" stroke="none" d="M12 3.2l9.4 4.2L12 11.6 2.6 7.4 12 3.2z" />
    <path d="M12 3.2l9.4 4.2L12 11.6 2.6 7.4 12 3.2z" />
    <path d="M6.4 9.9v4.6c0 1.5 2.9 2.9 5.6 2.9s5.6-1.4 5.6-2.9V9.9" />
    <path d="M21.4 7.4v5" />
    <circle cx="21.4" cy="13.6" r="1" fill="currentColor" stroke="none" />
  </svg>
);

/* Two arrows cycling: replacement guarantee. */
export const Refresh = ({ className }: P) => (
  <svg {...base(className)}>
    <circle className="icon-fill" cx="12" cy="12" r="9.2" fill="currentColor" stroke="none" />
    <path d="M19.2 11a7.4 7.4 0 0 0-12.9-4.1L4.6 8.4" />
    <path d="M4.4 4.6v4h4" />
    <path d="M4.8 13a7.4 7.4 0 0 0 12.9 4.1l1.7-1.5" />
    <path d="M19.6 19.4v-4h-4" />
  </svg>
);

/* Clipboard with a care plan and a pen: the health manager's plan. */
export const Clipboard = ({ className }: P) => (
  <svg {...base(className)}>
    <rect className="icon-fill" x="5" y="3.6" width="14" height="17.4" rx="2.4" fill="currentColor" stroke="none" />
    <rect x="5" y="3.6" width="14" height="17.4" rx="2.4" />
    <path d="M9 3.6a1.6 1.6 0 0 1 1.6-1.6h2.8A1.6 1.6 0 0 1 15 3.6v.9H9v-.9z" />
    <path d="M8.6 10.4h6.8M8.6 13.8h5M8.6 17.2h3.4" />
  </svg>
);

/* Clock: timing, discharge windows, schedules built around triggers. */
export const Clock = ({ className }: P) => (
  <svg {...base(className)}>
    <circle className="icon-fill" cx="12" cy="12" r="9.2" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="9.2" />
    <path d="M12 6.6V12l3.6 2.1" />
  </svg>
);

/* Magnifier over a person: no way to verify who you are hiring. */
export const UserSearch = ({ className }: P) => (
  <svg {...base(className)}>
    <circle className="icon-fill" cx="10.4" cy="10.4" r="6.4" fill="currentColor" stroke="none" />
    <circle cx="10.4" cy="10.4" r="6.4" />
    <path d="M15.2 15.2L20.4 20.4" />
    <circle cx="10.4" cy="8.8" r="1.9" />
    <path d="M7.2 14.1a3.7 3.7 0 0 1 6.4 0" />
  </svg>
);

/* Closed book with a slash: no condition-specific training. */
export const BookOff = ({ className }: P) => (
  <svg {...base(className)}>
    <path className="icon-fill" fill="currentColor" stroke="none" d="M5 4.6A2 2 0 0 1 7 2.6h11v14.6H7a2 2 0 0 0-2 2V4.6z" />
    <path d="M18 2.6H7a2 2 0 0 0-2 2v14.8a2 2 0 0 1 2-2h11" />
    <path d="M18 2.6v18.8" />
    <path d="M4.2 3.8l15.6 16.4" />
  </svg>
);

/* Calendar with a cross: no backup when they do not show up. */
export const CalendarX = ({ className }: P) => (
  <svg {...base(className)}>
    <rect className="icon-fill" x="3.2" y="5" width="17.6" height="16" rx="2.4" fill="currentColor" stroke="none" />
    <rect x="3.2" y="5" width="17.6" height="16" rx="2.4" />
    <path d="M3.2 9.8h17.6M8 3v4M16 3v4" />
    <path d="M10 13.4l4 4M14 13.4l-4 4" />
  </svg>
);

/* Eye with a slash: nobody is monitoring quality. */
export const EyeOff = ({ className }: P) => (
  <svg {...base(className)}>
    <path className="icon-fill" fill="currentColor" stroke="none" d="M12 5.4c4.4 0 8.1 2.9 9.6 6.6-1.5 3.7-5.2 6.6-9.6 6.6S3.9 15.7 2.4 12C3.9 8.3 7.6 5.4 12 5.4z" />
    <path d="M4.2 8.1C3.4 9.2 2.8 10.5 2.4 12c1.5 3.7 5.2 6.6 9.6 6.6 1.6 0 3.1-.4 4.4-1" />
    <path d="M9.4 6c.85-.4 1.7-.6 2.6-.6 4.4 0 8.1 2.9 9.6 6.6-.7 1.8-1.9 3.3-3.4 4.4" />
    <path d="M10.1 10.1a2.7 2.7 0 0 0 3.8 3.8" />
    <path d="M3.4 3.4l17.2 17.2" />
  </svg>
);

/* A hand cradling a heart: the caregiver relationship. */
export const HandHeart = ({ className }: P) => (
  <svg {...base(className)}>
    <path className="icon-fill" fill="currentColor" stroke="none" d="M12 9.4L9.9 7.4a2.3 2.3 0 1 1 3.3-3.2l.8.8.8-.8a2.3 2.3 0 1 1 3.2 3.3L12 9.4z" />
    <path d="M12.05 9.2L9.9 7.15a2.25 2.25 0 0 1 3.15-3.2l.85.8.85-.8a2.25 2.25 0 0 1 3.15 3.2L12.05 9.2z" />
    <path d="M3 14.4l3-1.2 4.6 1.9h3.1a1.5 1.5 0 0 1 0 3h-3.1" />
    <path d="M10.6 18.1l6.6-2a2 2 0 0 1 2.5 1.2L14 20.6a3.5 3.5 0 0 1-2.4.2L6 19.2l-3 1.1" />
  </svg>
);

/* Syringe: clinical nursing tasks. */
export const Syringe = ({ className }: P) => (
  <svg {...base(className)}>
    <path className="icon-fill" fill="currentColor" stroke="none" d="M13.2 5.9l4.9 4.9-6.8 6.8-4.9-4.9 6.8-6.8z" />
    <path d="M13.4 5.7l4.9 4.9-7 7-4.9-4.9 7-7z" />
    <path d="M16.6 2.5l4.9 4.9" />
    <path d="M19 4.9l-2.4 2.4" />
    <path d="M6.4 12.7L3 16.1v4.9h4.9l3.4-3.4" />
    <path d="M11.2 8l2.4 2.4M9 10.2l2.4 2.4" />
  </svg>
);

/* Heartbeat trace: recovery monitoring, physiotherapy progress. */
export const Activity = ({ className }: P) => (
  <svg {...base(className)}>
    <circle className="icon-fill" cx="12" cy="12" r="9.2" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="9.2" />
    <path d="M4.4 12.4h3.1l1.9-4.3 2.9 8.1 2-3.8h3.3" />
  </svg>
);

/* Head profile with a memory spiral: dementia and cognition. */
export const Brain = ({ className }: P) => (
  <svg {...base(className)}>
    <path className="icon-fill" fill="currentColor" stroke="none" d="M14.6 2.9a7.6 7.6 0 0 1 4 12.3v5.9H8.1v-3.3H5.6a1.4 1.4 0 0 1-1.2-2.1l2-3.5a7.6 7.6 0 0 1 8.2-9.3z" />
    <path d="M18.6 15.2a7.6 7.6 0 1 0-12.2-3.1l-2 3.5a1.4 1.4 0 0 0 1.2 2.1h2.5v3.3h10.5v-5.8z" />
    <path d="M14.3 8.6a2.1 2.1 0 1 0-2.6 2.9 2.1 2.1 0 0 0 1.6 3.2" />
  </svg>
);

/* Heart with a pulse line: post-surgical recovery. */
export const HeartPulse = ({ className }: P) => (
  <svg {...base(className)}>
    <path className="icon-fill" fill="currentColor" stroke="none" d="M12 20.6l-7.3-7A4.6 4.6 0 0 1 12 7.4a4.6 4.6 0 0 1 7.3 6.2l-7.3 7z" />
    <path d="M19.1 13.8A4.65 4.65 0 0 0 12 7.5a4.65 4.65 0 0 0-7.1 6.3l7.1 6.8 7.1-6.8z" />
    <path d="M3.4 12.6h3.3l1.4-2.4 2.2 4.6 1.6-2.8h2.6" />
  </svg>
);

/* House with a heart: daily elder care at home. */
export const HomeIcon = ({ className }: P) => (
  <svg {...base(className)}>
    <path className="icon-fill" fill="currentColor" stroke="none" d="M12 3.1l8.4 6.6v10.2H3.6V9.7L12 3.1z" />
    <path d="M3.6 9.9L12 3.2l8.4 6.7v9.4a1.4 1.4 0 0 1-1.4 1.4H5a1.4 1.4 0 0 1-1.4-1.4V9.9z" />
    <path d="M12 17.6l-2.5-2.4a1.65 1.65 0 0 1 2.5-2.1 1.65 1.65 0 0 1 2.5 2.1L12 17.6z" />
  </svg>
);

/* Lungs: ventilator and ICU step-down care. */
export const Lungs = ({ className }: P) => (
  <svg {...base(className)}>
    <path className="icon-fill" fill="currentColor" stroke="none" d="M9.6 10.2c0 4.4-.7 8.6-3.9 8.6-1.9 0-2.8-1.5-2.8-3.6 0-3.4 1.7-7.3 3.6-8.8 1.6-1.3 3.1-.6 3.1 1.2v2.6zm4.8 0c0 4.4.7 8.6 3.9 8.6 1.9 0 2.8-1.5 2.8-3.6 0-3.4-1.7-7.3-3.6-8.8-1.6-1.3-3.1-.6-3.1 1.2v2.6z" />
    <path d="M12 3v8.4" />
    <path d="M12 11.4c0 4.6-1.1 7.4-4.3 7.4-2 0-3.1-1.4-3.1-3.6 0-3.6 1.8-7.6 3.8-9.2 1.7-1.4 3.6-.6 3.6 1.4" />
    <path d="M12 11.4c0 4.6 1.1 7.4 4.3 7.4 2 0 3.1-1.4 3.1-3.6 0-3.6-1.8-7.6-3.8-9.2-1.7-1.4-3.6-.6-3.6 1.4" />
  </svg>
);

/* Question mark in a circle: not sure what you need. */
export const HelpCircle = ({ className }: P) => (
  <svg {...base(className)}>
    <circle className="icon-fill" cx="12" cy="12" r="9.2" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="9.2" />
    <path d="M9.5 9.4a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.2-2.5 3.9" />
    <circle cx="12" cy="17.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

/* Small check for dense lists. */
export const CheckMini = ({ className }: P) => (
  <svg {...base(className)} strokeWidth={2.2}>
    <path d="M4.6 12.4l4.6 4.6L19.4 6.8" />
  </svg>
);

/* Nurse: capped figure with a stethoscope. Used for the caregiver-type cards. */
export const Nurse = ({ className }: P) => (
  <svg {...base(className)}>
    <circle className="icon-fill" cx="12" cy="7.6" r="4.1" fill="currentColor" stroke="none" />
    <path d="M7.9 6.2h8.2" />
    <path d="M12 3.5v2.7" />
    <circle cx="12" cy="8.6" r="3.4" />
    <path d="M5.4 21v-1.6a5.2 5.2 0 0 1 3.6-4.9" />
    <path d="M15 14.5a5.2 5.2 0 0 1 3.6 4.9V21" />
    <path d="M9.4 14.9v2.2a2.6 2.6 0 0 0 5.2 0v-2.2" />
  </svg>
);

/* Wound dressing pad with tape: post-discharge wound care. */
export const Dressing = ({ className }: P) => (
  <svg {...base(className)}>
    <rect className="icon-fill" x="2.6" y="8.4" width="18.8" height="7.2" rx="3.6" fill="currentColor" stroke="none" transform="rotate(-30 12 12)" />
    <rect x="2.6" y="8.4" width="18.8" height="7.2" rx="3.6" transform="rotate(-30 12 12)" />
    <circle cx="12" cy="12" r="2.9" />
    <path d="M12 10.6v2.8M10.6 12h2.8" />
  </svg>
);

/* ---------------------------------------------------------------------------
   Care scene pictograms, used on the testimonial cards.

   Solid silhouettes on a 48-unit grid rather than the 24-unit line icons above,
   because two human figures need the extra room to stay readable. Drawn from
   scratch: the reference images that inspired these were watermarked stock, so
   nothing here is traced from them.
   ------------------------------------------------------------------------- */

const scene = (className?: string) => ({
  className,
  viewBox: "0 0 48 48",
  fill: "currentColor",
  xmlns: "http://www.w3.org/2000/svg",
});

/** Nurse standing at a bedside with an IV stand. Post-discharge and nursing. */
export const SceneBedside = ({ className }: P) => (
  <svg {...scene(className)}>
    {/* bed */}
    <path d="M4 26h2v12H4V26zm2 6h30a4 4 0 0 1 4 4v2H6v-6z" />
    <path d="M38 38h2v6h-2v-6zM6 38h2v6H6v-6z" />
    {/* patient: head on the pillow, blanket over the legs */}
    <circle cx="13" cy="27" r="3.2" />
    <path d="M17 30.5c4 0 8 .6 11 1.5H17v-1.5z" />
    {/* caregiver */}
    <circle cx="31" cy="12" r="4" />
    <path d="M27.5 17h7a3 3 0 0 1 3 3v9h-3v-6l-1 6h-5.5l-1-6v6h-2.5v-9a3 3 0 0 1 3-3z" />
    <path d="M27 24.5c-2.6 1.2-5 2.6-7 4.2l1.4 1.7c1.9-1.5 4-2.8 6.4-3.9l-.8-2z" />
    {/* IV stand */}
    <path d="M43 6h1.6v32H43V6z" />
    <path d="M40.6 8h6.4v5.5a3.2 3.2 0 0 1-6.4 0V8z" />
    <path d="M40.4 43.4h6.8v1.6h-6.8v-1.6zM43 38h1.6v5.4H43V38z" />
  </svg>
);

/** Caregiver steadying someone using a walking frame. Elder care and mobility. */
export const SceneWalker = ({ className }: P) => (
  <svg {...scene(className)}>
    {/* caregiver */}
    <circle cx="10" cy="9" r="4" />
    <path d="M6.5 14h7a3 3 0 0 1 3 3v11h-3.2v14h-3V32h-.6v10h-3V28H3.5V17a3 3 0 0 1 3-3z" />
    {/* the person being helped */}
    <circle cx="24" cy="12.5" r="3.8" />
    <path d="M20.6 17.4h6.8a2.8 2.8 0 0 1 2.8 2.8v9.6h-2.7v12.2h-2.8V33.6h-.6v8.4h-2.8V29.8h-2.7v-9.6a2.8 2.8 0 0 1 2-2.8z" />
    {/* caregiver's supporting arm across the back */}
    <path d="M15.4 19.2c1.9 0 3.8.5 5.5 1.5l-1.1 2.3a9.4 9.4 0 0 0-4.4-1.3v-2.5z" />
    {/* both hands forward onto the frame */}
    <path d="M28.6 20.6c2.4.8 4.6 2 6.6 3.6l-1.5 1.9a20 20 0 0 0-5.6-3.1l.5-2.4z" />
    {/* walking frame, directly in front */}
    <path d="M33.4 24h1.9v16h-1.9V24zm7.4 0h1.9v16h-1.9V24z" />
    <path d="M33.4 24h9.3v1.9h-9.3V24zm0 6.6h9.3v1.7h-9.3v-1.7z" />
    <circle cx="34.3" cy="42" r="2.1" />
    <circle cx="41.7" cy="42" r="2.1" />
  </svg>
);

/** Caregiver sitting at the bedside of a patient propped up in bed. */
export const SceneSeated = ({ className }: P) => (
  <svg {...scene(className)}>
    {/* bed: headboard on the left, base and legs */}
    <path d="M2 16h2.6v18H2V16z" />
    <path d="M4.6 28h22a2.6 2.6 0 0 1 2.6 2.6V34H4.6v-6z" />
    <path d="M4.6 34h2.2v6H4.6v-6zm22.4 0h2.2v6H27v-6z" />
    {/* patient propped against the headboard, blanket over the legs */}
    <circle cx="10.5" cy="16.5" r="3.6" />
    <path d="M7 21h7a2.7 2.7 0 0 1 2.7 2.7V28H4.3v-4.3A2.7 2.7 0 0 1 7 21z" />
    <path d="M16.7 24.6h8.6a2.7 2.7 0 0 1 2.7 2.7V28H16.7v-3.4z" />
    {/* caregiver on a stool at the bedside */}
    <circle cx="37" cy="13" r="4" />
    <path d="M33.2 18h7.6a3 3 0 0 1 3 3v10h-13.6V21a3 3 0 0 1 3-3z" />
    {/* thighs and lower legs, seated */}
    <path d="M30.2 31h13.6v3.2h-4.4V42h-3v-7.8h-2.8V42h-3v-7.8h-0.4V31z" />
    {/* the near hand reaching to the patient */}
    <path d="M32.4 23.4c-2.6.9-5 2.2-7.2 3.9l1.5 1.9c1.9-1.5 4-2.6 6.3-3.4l-.6-2.4z" />
    {/* stool */}
    <path d="M29.4 34h15v2.2h-15V34z" />
  </svg>
);

/** Caregiver assisting someone seated: grooming and daily personal care. */
export const ScenePersonalCare = ({ className }: P) => (
  <svg {...scene(className)}>
    {/* caregiver standing */}
    <circle cx="13" cy="8.5" r="4.2" />
    <path d="M9.2 13.8h7.6a3.2 3.2 0 0 1 3.2 3.2v11h-3.4v15.6h-3.2V31.4h-.8v12.2H9.4V28H6V17a3.2 3.2 0 0 1 3.2-3.2z" />
    {/* the caregiver's arm reaching across */}
    <path d="M19 18.6c3 .6 5.8 1.9 8.2 3.9l-1.6 2c-2-1.6-4.4-2.7-6.9-3.2l.3-2.7z" />
    {/* seated person */}
    <circle cx="31.5" cy="18" r="4" />
    <path d="M27.6 23h7.8a3 3 0 0 1 3 3v6h-13.8v-6a3 3 0 0 1 3-3z" />
    <path d="M24.6 32h13.8v3.2H30v6.4h-3.2V35.2h-2.2V32z" />
    {/* stool */}
    <path d="M23 36h17v2.4H23V36z" />
    <path d="M25 38.4h2v5.2h-2v-5.2zm11 0h2v5.2h-2v-5.2z" />
  </svg>
);
