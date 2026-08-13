// Footer for the four /nursing pages.
//
// Deliberately small. This is a paid nursing-attendant funnel, so the footer
// carries only what earns its place: internal links to the four nursing pages,
// a NAP block the page schema corroborates, city coverage as context, and the
// legal links. Everything that would send a visitor off to unrelated Portea
// services (physiotherapy, lab tests, blogs, careers, social) was removed, both
// to keep the page focused on one conversion and to stop leaking link equity
// out of the nursing cluster.

import Link from "next/link";

import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/nursing-contact";

const PORTEA = "https://www.portea.com";

const NURSING_LINKS = [
  { href: "/", label: "Caregivers and nurses at home" },
  { href: "/elder-care", label: "Elder care attendants" },
  { href: "/dementia", label: "Dementia care at home" },
  { href: "/post-discharge", label: "Post-discharge nursing" },
];

/** Plain text, not links: Portea has no per-city page to point at, so linking
    these would create dead ends. They still give crawlers coverage context. */
const CITIES =
  "Bangalore, Mumbai, Delhi NCR, Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, Jaipur, Lucknow, Chandigarh, Kochi, Coimbatore, Indore, Nagpur and 120 more";

const linkClass =
  "footer-link inline-block py-1 text-[13.5px] leading-6 transition";

export function NursingFooter() {
  return (
    <footer className="bg-[var(--portea-night)] px-6 pt-12 pb-24 text-white lg:pb-10">
      <div className="mx-auto max-w-[1080px]">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href={PORTEA} className="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-white">
              Portea
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--portea-teal-bright)]">
                Heal at home
              </span>
            </a>
            <p className="mt-4 max-w-sm text-[13.5px] leading-6 text-white/75">
              Background-verified nursing attendants and nurses for care at home, placed and
              trained on your parent&apos;s condition by a dedicated health manager. Available in
              135+ cities across India.
            </p>
          </div>

          {/* Internal links: the whole point of this footer. */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">Nursing care at home</h3>
            <ul className="mt-3 space-y-1">
              {NURSING_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* NAP */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">Talk to us</h3>
            <a href={PHONE_HREF} className="mt-3 block text-lg font-bold text-white transition hover:text-[var(--portea-teal-bright)]">
              {PHONE_DISPLAY}
            </a>
            <a href="mailto:bookings@portea.com" className={linkClass}>bookings@portea.com</a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-[12.5px] leading-6 text-white/70">
            <span className="font-semibold text-white/75">Home nursing across India: </span>
            {CITIES}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-[12.5px] text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()}{" "}
            <a href={PORTEA} className="footer-link transition">Portea Medical</a>. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={`${PORTEA}/privacy-policy/`} className="footer-link transition">Privacy policy</a>
            <a href={`${PORTEA}/terms-conditions/`} className="footer-link transition">Terms and conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
