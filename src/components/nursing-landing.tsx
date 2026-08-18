import Image from "next/image";
import Link from "next/link";

import { NursingLeadForm } from "@/components/nursing-lead-form";
import { NursingFooter } from "@/components/nursing-footer";
import { NursingStickyCta } from "@/components/nursing-sticky-cta";
import { Reveal } from "@/components/reveal";
import { TestimonialMarquee } from "@/components/testimonial-marquee";
import {
  Activity,
  BookOff,
  Brain,
  CalendarX,
  CheckMini,
  Clipboard,
  EyeOff,
  GradCap,
  HandHeart,
  HeartPulse,
  HelpCircle,
  HomeIcon,
  Lungs,
  Nurse,
  Refresh,
  ShieldCheck,
  UserSearch,
} from "@/components/nursing-icons";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/nursing-contact";

const NAV_LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#caregivers", label: "Caregivers" },
  { href: "#programs", label: "Programs" },
];

const BADGES = [
  { icon: ShieldCheck, label: "Background-verified" },
  { icon: GradCap, label: "Portea-trained" },
  { icon: Refresh, label: "Replacement guarantee" },
  { icon: Clipboard, label: "Health manager included" },
];

const PROBLEMS = [
  { icon: UserSearch, title: "No way to verify who you are hiring", body: "Agencies send whoever is available. No background check, no medical training records, no references you can actually call." },
  { icon: BookOff, title: "They are not trained for your parent's condition", body: "A generic attendant does not know how to handle a dementia patient's sundowning, manage a tracheostomy, or track post-surgical vitals." },
  { icon: CalendarX, title: "No backup when they do not show up", body: "Your caregiver calls in sick at 6am. The agency says they will try to send someone. Your parent is alone." },
  { icon: EyeOff, title: "Nobody is monitoring the quality of care", body: "No one checks if medications are given on time, if the patient is being turned, or if early warning signs are being missed." },
];

const SOLUTION = [
  "Background-verified before placement",
  "Trained on your parent's specific condition",
  "Health manager monitors and adjusts care",
  "Replacement guarantee if the fit is not right",
  "Your family updated every week",
];

const STEPS = [
  { title: "Tell your health manager about your parent", body: "Share their condition, daily routine, and what kind of support they need. Your health manager asks the right questions." },
  { title: "We match a trained, verified caregiver", body: "Based on your parent's condition, location, and schedule, your health manager selects the right caregiver from Portea's network." },
  { title: "Your health manager places and trains them", body: "The health manager introduces the caregiver at home, trains them on your parent's case, and sets the care routine." },
  { title: "Ongoing monitoring and support", body: "Your health manager checks in regularly, tracks quality, adjusts the plan, and replaces the caregiver if the fit is not right." },
];

const CAREGIVERS = [
  { icon: HandHeart, tint: "bg-[var(--portea-teal-soft)] text-[var(--portea-teal)]", title: "Nursing Attendant", body: "Daily support with bathing, feeding, mobility, medication reminders, and companionship. Trained on condition-specific protocols by your health manager.", tag: "12h or 24h" },
  { icon: Nurse, tint: "bg-[var(--portea-orange-soft)] text-[var(--portea-orange-dark)]", title: "Nurse", body: "Clinical care at home: vitals monitoring, wound care, injections, catheter and drain management, IV infusions, and post-surgical protocols.", tag: "Scheduled visits or live-in" },
  { icon: Activity, tint: "bg-[var(--portea-teal-soft)] text-[var(--portea-teal)]", title: "Physiotherapist", body: "At-home sessions for post-surgical rehab, stroke recovery, chronic pain, fall prevention, and mobility. Coordinated with your health manager.", tag: "Session-based" },
  { icon: Clipboard, tint: "bg-[var(--portea-teal-soft)] text-[var(--portea-teal)]", title: "Care Manager", body: "A licensed clinician who becomes your parent's single point of contact. Builds the plan, coordinates services, trains caregivers, sends weekly updates.", tag: "Included with placement" },
];

// `href` points at the matching sub-page. ICU step-down has no page of its own,
// so it sends people to the form instead of nowhere.
const PROGRAMS = [
  { icon: Brain, img: "/dementia-1.webp", href: "/dementia", cta: "See how it works", title: "Dementia and Memory Care", body: "Attendants trained in cognitive stimulation, sundowning management, safety protocols, and structured routines for moderate-stage patients." },
  { icon: HeartPulse, img: "/post-discharge-home1.webp", href: "/post-discharge", cta: "See how it works", title: "Post-Surgical Recovery", body: "Nurses and attendants for discharge coordination, wound care, medication management, physio support, and return-to-function tracking." },
  { icon: HomeIcon, img: "/elder-care-2.png", href: "/elder-care", cta: "See how it works", title: "Daily Elder Care", body: "Trained attendants for daily support with mobility, bathing, feeding, companionship, and medication reminders for ageing parents." },
  { icon: Lungs, img: "/post-discharge-2.png", href: "#form", cta: "Get a free care assessment", title: "ICU Step-Down and Ventilator Care", body: "ICU-trained nurses for ventilator management, tracheostomy care, feeding tube management, and continuous vitals monitoring at home." },
];

const STATS = [
  { val: "10,000+", lbl: "Clinicians in our network" },
  { val: "135+", lbl: "Cities across India" },
  { val: "2M+", lbl: "Patients served since 2013" },
  { val: "120,000+", lbl: "Home visits every month" },
];

// Real appreciations from Portea's Nursing Attendant log. Attribution is first
// name plus last initial and city: enough to read as a real person, without
// publishing a full name from an internal record. Patient names, patient IDs
// and phone numbers from that log are never published.
const TESTIMONIALS = [
  {
    name: "Prakash Suratkar, Mumbai",
    role: "Nursing Attendant",
    quote:
      "I availed Nursing Attendant service for my mother and must say that the services provided by the person who visited my home were excellent. The nursing attendants who visited our house for the last one month were very proactive and kind. The manager Mr. Joji was very communicative.",
  },
  {
    name: "Anila D., Mumbai",
    role: "Nursing Attendant",
    quote:
      "I want to express my appreciation for the excellent coordination in assigning us attendant Akansha. The communication and updates were seamless and kept us well informed throughout. Akansha was punctual, kind, patient and provided my mother-in-law with exceptional care. We felt completely at ease knowing she was in such good hands.",
  },
  {
    name: "Sudhir Mehta",
    role: "Home nursing",
    quote:
      "Brother Prince had assisted us with medical assistance. He was very good and efficient. Would highly recommend his services to everyone. He ranks 10 out of 10 on all matters. Thank you and Prince for the timely help and service.",
  },
  {
    name: "Irum J., Mumbai",
    role: "Nursing Attendant",
    quote:
      "My family and I personally wanted to thank you for all the service given by your company. It was amazing. We have recommended other people as well. Joji, thank you for all your support. You have been a call away for us in any situation.",
  },
];

export const NURSING_FAQS = [
  { q: "How are your caregivers different from what I would find through an agency?", a: "Three things. First, every Portea caregiver is background-verified before placement. Second, your health manager trains them on your parent's specific condition, not just generic caregiving. Third, your health manager monitors care quality over time and replaces the caregiver if the fit is not right. Most agencies drop someone at your door and move on. Portea stays in the picture." },
  { q: "What if the caregiver is not a good fit?", a: "Your health manager replaces them. This is one of the core guarantees. If the caregiver is not working out for any reason, tell your health manager and they will source and train a replacement. You should not have to start the search over from scratch." },
  { q: "I live abroad. Can I arrange care for my parent through this?", a: "Yes. Many families we support have children in other cities or countries. Your health manager becomes your single point of contact, sends weekly written updates, and is reachable across time zones. You manage one relationship instead of coordinating from a distance." },
  { q: "Which cities are you in?", a: "Portea operates across 135+ cities in India. Share your parent's location when you reach out and we will confirm availability for your area." },
  { q: "Is there a lock-in or contract?", a: "No. You can adjust, pause, or stop care at any time. Your health manager walks you through everything before any commitment." },
  { q: "What does the health manager do?", a: "Your health manager is a licensed clinician with geriatric training. They assess your parent's needs, match the right caregiver from Portea's network, train that caregiver on your parent's specific condition and routines, and then monitor care quality on an ongoing basis. If something changes, a new diagnosis, a fall, a medication adjustment, they adjust the plan and retrain the caregiver, and they send your family updates every week." },
];

const btnPrimary = "btn btn-primary px-7 py-3.5 text-[15px] sm:px-8 sm:py-4 sm:text-base";
const btnSecondary = "btn btn-secondary px-7 py-3.5 text-[15px] sm:px-8 sm:py-4 sm:text-base";

export function NursingLanding() {
  return (
    <main className="bg-white text-[var(--portea-ink-soft)]">
      {/* NAV */}
      <nav className="sticky top-0 z-40 border-b border-[var(--portea-line)] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-5 py-3 sm:px-6 sm:py-3.5">
          <a href="https://www.portea.com" aria-label="Portea" className="flex shrink-0 items-center">
            <Image src="/portea-logo.svg" alt="Portea" width={112} height={27} priority className="h-6 w-auto sm:h-7" />
          </a>
          <div className="hidden items-center gap-6 lg:flex xl:gap-7">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-[var(--portea-muted)] transition hover:text-[var(--portea-teal)]">{l.label}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href={PHONE_HREF} className="hidden text-sm font-semibold text-[var(--portea-teal-dark)] transition hover:text-[var(--portea-teal)] md:block">
              {PHONE_DISPLAY}
            </a>
            <a href="#form" className="btn btn-primary px-4 py-2.5 text-[13px] sm:px-5 sm:text-sm">
              Get a free assessment
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="bg-[var(--portea-cream)]">
        <div className="mx-auto grid max-w-[1180px] items-start gap-8 px-5 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1.02fr_0.98fr] lg:grid-rows-[auto_auto] lg:gap-x-12 lg:gap-y-7 lg:py-10">
          <Reveal className="lg:col-start-1 lg:row-start-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--portea-teal-line)] bg-white px-4 py-1.5 text-[12.5px] font-semibold text-[var(--portea-muted)]">
              India&apos;s largest home healthcare company · <strong className="text-[var(--portea-teal-dark)]">10,000+ clinicians</strong>
            </span>
            <h1 className="mt-4 text-[1.8rem] leading-[1.16] text-[var(--portea-ink)] sm:mt-6 sm:text-[2.5rem] lg:text-[2.9rem]">
              A trained caregiver for your parent,{" "}
              <em className="accent-underline not-italic text-[var(--portea-teal-dark)]">managed by your health manager</em>
            </h1>
            <p className="mt-3 max-w-xl text-[15.5px] leading-[1.7] text-[var(--portea-ink-soft)] sm:mt-5 sm:text-lg">
              Background-verified nursing attendants and nurses, placed and trained on your parent&apos;s specific condition by a dedicated health manager who coordinates their care.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3">
              <a href="#form" className={btnPrimary}>Get a free assessment</a>
              <a href={PHONE_HREF} className={btnSecondary}>Call {PHONE_DISPLAY}</a>
            </div>
          </Reveal>
          {/* Right column: photo, then the short form directly under it, so the
              form is in the first fold on a laptop. The photo runs a wider crop
              here than elsewhere to buy the form that vertical room. */}
          <Reveal className="flex w-full flex-col-reverse gap-4 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:flex-col lg:gap-3">
            <div className="overflow-hidden rounded-[1.5rem] border border-white bg-white p-2 shadow-[0_24px_50px_-30px_rgba(13,34,34,0.35)]">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.15rem] lg:aspect-[16/6]">
                <Image src="/nursing-hero.png" alt="A Portea caregiver in uniform sitting with a smiling elderly woman at home" fill sizes="(max-width: 1024px) 92vw, 520px" className="object-cover" priority />
              </div>
            </div>
            <div>
              <NursingLeadForm
                compact
                heading="Get a free assessment"
                subtitle="Tell us who needs care. Your health manager will call you back."
              />
            </div>
          </Reveal>

          {/* Third grid child so the DOM order is text, form, badges. On phones
              that puts the form before the badges; at lg the explicit placement
              pins the badges under the CTAs in the left column. */}
          <Reveal className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <div
              className="grid grid-cols-1 gap-x-5 gap-y-3.5 border-t border-[var(--portea-teal-line)] pt-6 sm:grid-cols-2"
            >
              {BADGES.map((b) => (
                <div key={b.label} className="group flex items-center gap-3 text-[14.5px] font-medium text-[var(--portea-ink-soft)]">
                  <span className="icon-tile flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--portea-teal-line)] bg-white text-[var(--portea-teal)]">
                    <b.icon className="h-6 w-6" />
                  </span>
                  <span>{b.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="mx-auto max-w-[1120px] px-5 py-14 sm:px-6 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--portea-teal-dark)]">The reality today</div>
            <h2 className="mt-3 text-[1.95rem] leading-[1.18] text-[var(--portea-ink)] sm:text-[2.45rem]">Managing your parent&apos;s care alone is exhausting</h2>
            <div className="mt-7 space-y-5">
              {PROBLEMS.map((p) => (
                <div key={p.title} className="group flex gap-4">
                  <span className="icon-tile flex h-12 w-12 min-w-12 items-center justify-center rounded-xl bg-[#fef2f2] text-[#dc2626]">
                    <p.icon className="h-7 w-7" />
                  </span>
                  <div>
                    <h3 className="text-[15.5px] font-semibold text-[var(--portea-ink)]">{p.title}</h3>
                    <p className="mt-1 text-[14.5px] leading-[1.7] text-[var(--portea-ink-soft)]">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <div className="rounded-2xl bg-[var(--portea-teal-dark)] p-7 text-white sm:p-9">
              <h3 className="text-[1.3rem] text-white sm:text-[1.4rem]">You should not have to do this alone</h3>
              <p className="mt-3 text-[14.5px] leading-[1.75] text-white/85">Every Portea caregiver is placed by a dedicated health manager: a licensed clinician who knows your parent&apos;s case, trains the caregiver on their specific needs, and monitors care quality week over week.</p>
              <ul className="mt-6 space-y-3">
                {SOLUTION.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[14.5px] leading-6 text-white/95">
                    <span className="mt-0.5 flex h-5 w-5 min-w-5 items-center justify-center rounded-full bg-white/15 text-white">
                      <CheckMini className="h-3.5 w-3.5" />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="scroll-mt-20 bg-[var(--portea-cream)]">
        <div className="mx-auto max-w-[1120px] px-5 py-14 text-center sm:px-6 sm:py-20">
          <Reveal>
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--portea-teal-dark)]">How it works</div>
            <h2 className="mt-3 text-[1.95rem] leading-[1.18] text-[var(--portea-ink)] sm:text-[2.45rem]">From your first call to care at home</h2>
            <p className="mx-auto mt-3 max-w-xl text-[16px] leading-7 text-[var(--portea-ink-soft)] sm:text-[17px]">Your health manager handles the matching, placement, training, and ongoing monitoring.</p>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.title}>
                <div className="group text-center">
                  <div className="icon-tile mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--portea-teal)] text-2xl font-bold text-white">{i + 1}</div>
                  <h3 className="mt-4 text-[16px] font-semibold text-[var(--portea-ink)]">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-[250px] text-[14.5px] leading-[1.7] text-[var(--portea-ink-soft)]">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CAREGIVER TYPES */}
      <section id="caregivers" className="scroll-mt-20">
        <div className="mx-auto max-w-[1120px] px-5 py-14 text-center sm:px-6 sm:py-20">
          <Reveal>
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--portea-teal-dark)]">Caregivers and clinicians</div>
            <h2 className="mt-3 text-[1.95rem] leading-[1.18] text-[var(--portea-ink)] sm:text-[2.45rem]">The right caregiver for your parent&apos;s needs</h2>
            <p className="mx-auto mt-3 max-w-xl text-[16px] leading-7 text-[var(--portea-ink-soft)] sm:text-[17px]">Not sure what your parent needs? Your health manager recommends the right type of caregiver after understanding their condition.</p>
          </Reveal>
          <div className="mt-10 grid gap-4 text-left sm:mt-11 sm:grid-cols-2 lg:grid-cols-3">
            {CAREGIVERS.map((c) => (
              <Reveal key={c.title}>
                <div className="group lift h-full rounded-2xl border border-[var(--portea-line)] bg-white p-6 hover:border-[var(--portea-teal-line)] hover:shadow-[0_18px_40px_-24px_rgba(13,34,34,0.35)] sm:p-7">
                  <span className={`icon-tile flex h-14 w-14 items-center justify-center rounded-2xl ${c.tint}`}>
                    <c.icon className="h-8 w-8" />
                  </span>
                  <h3 className="mt-4 text-[17px] font-semibold text-[var(--portea-ink)]">{c.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.7] text-[var(--portea-ink-soft)]">{c.body}</p>
                  <span className="mt-3 inline-block rounded-md bg-[var(--portea-cream-deep)] px-2.5 py-1 text-xs font-semibold text-[var(--portea-teal-dark)]">{c.tag}</span>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <a href="#form" className="group lift flex h-full flex-col rounded-2xl border-2 border-[var(--portea-orange)] bg-[var(--portea-orange-soft)] p-6 sm:p-7">
                <span className="icon-tile flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[var(--portea-orange)]">
                  <HelpCircle className="h-8 w-8" />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-[var(--portea-ink)]">Not sure what you need?</h3>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-[var(--portea-ink-soft)]">That is the most common starting point. Your health manager will assess your parent&apos;s condition and recommend the right caregiver and level of clinical support.</p>
                <span className="mt-3 inline-block rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-[var(--portea-orange-ink)]">Start with a free assessment</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="scroll-mt-20 bg-[var(--portea-cream)]">
        <div className="mx-auto max-w-[1120px] px-5 py-14 text-center sm:px-6 sm:py-20">
          <Reveal>
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--portea-teal-dark)]">Specialized programs</div>
            <h2 className="mt-3 text-[1.95rem] leading-[1.18] text-[var(--portea-ink)] sm:text-[2.45rem]">Caregivers trained for specific conditions</h2>
            <p className="mx-auto mt-3 max-w-xl text-[16px] leading-7 text-[var(--portea-ink-soft)] sm:text-[17px]">Your health manager matches a caregiver with the right training for your parent&apos;s situation.</p>
          </Reveal>
          <div className="mt-9 grid gap-5 text-left sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMS.map((p) => {
              const card = (
                // Flex column with mt-auto on the link row, so "See how it
                // works" sits on the same baseline in every card regardless of
                // how long the title and body run.
                <div className="group lift flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--portea-line)] bg-white hover:border-[var(--portea-teal)] hover:shadow-[0_18px_40px_-24px_rgba(13,34,34,0.35)]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={p.img} alt={p.title} fill sizes="(max-width: 768px) 92vw, 260px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="icon-tile flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--portea-teal-soft)] text-[var(--portea-teal)]">
                      <p.icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-3 text-[15.5px] font-semibold text-[var(--portea-ink)]">{p.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.7] text-[var(--portea-ink-soft)]">{p.body}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[13px] font-semibold text-[var(--portea-orange-ink)]">
                      {p.cta}
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </div>
              );
              return (
                <Reveal key={p.title} className="h-full">
                  {/* "#form" is an in-page anchor, so it uses a plain <a>
                      rather than next/link's router navigation. */}
                  {p.href.startsWith("#") ? (
                    <a href={p.href} className="block h-full">{card}</a>
                  ) : (
                    <Link href={p.href} className="block h-full">{card}</Link>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRUST. Tinted full-width band so the testimonials read as a distinct,
          highlighted section rather than more body copy. */}
      <section className="bg-[var(--portea-teal-soft)]">
        <div className="mx-auto max-w-[1120px] px-5 py-14 text-center sm:px-6 sm:py-20">
        <Reveal>
          <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--portea-teal-dark)]">Why families trust Portea</div>
          <h2 className="mt-3 text-[1.95rem] leading-[1.18] text-[var(--portea-ink)] sm:text-[2.45rem]">Every caregiver is verified, trained, and monitored</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-x-12 gap-y-8 sm:gap-x-14">
            {STATS.map((s) => (
              <div key={s.lbl} className="text-center">
                <div className="text-[1.9rem] font-bold text-[var(--portea-teal)] sm:text-[2.1rem]">{s.val}</div>
                <div className="mt-1 text-[13px] text-[var(--portea-ink-soft)]">{s.lbl}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <TestimonialMarquee
            items={TESTIMONIALS.map((t) => ({ quote: t.quote, source: `${t.name} · ${t.role}` }))}
          />
        </Reveal>
        </div>
      </section>

      {/* FORM */}
      <section id="form" className="scroll-mt-20 bg-[var(--portea-cream-deep)] px-5 py-14 sm:px-6 sm:py-20">
        <NursingLeadForm />
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[760px] px-5 py-14 sm:px-6 sm:py-20">
        <Reveal>
          <h2 className="text-center text-[1.95rem] leading-[1.18] text-[var(--portea-ink)] sm:text-[2.45rem]">Common questions</h2>
        </Reveal>
        <div className="mt-8 space-y-3 sm:mt-10">
          {NURSING_FAQS.map((f, i) => (
            <details key={f.q} open={i === 0} className="group rounded-xl border border-[var(--portea-line)] bg-white px-5 open:border-[var(--portea-teal-line)] open:bg-[var(--portea-cream)] sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-semibold text-[var(--portea-ink)] transition hover:text-[var(--portea-teal)] sm:py-5 sm:text-base [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--portea-teal-soft)] text-lg leading-none text-[var(--portea-teal-dark)] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-5 text-[14.5px] leading-[1.8] text-[var(--portea-ink-soft)]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[var(--portea-teal-dark)] px-5 py-14 text-center sm:px-6 sm:py-20">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-[1.95rem] leading-[1.18] text-white sm:text-[2.45rem]">Get a free assessment for your parent</h2>
          <p className="mx-auto mt-3 max-w-lg text-[15.5px] leading-7 text-white/80 sm:text-base">Tell us about your parent&apos;s needs. A health manager will call you to recommend the right caregiver and level of support.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#form" className="btn btn-primary px-8 py-4 text-base">
              Get an assessment
            </a>
            <a href={PHONE_HREF} className="btn btn-on-dark px-8 py-4 text-base">
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </Reveal>
      </section>

      <NursingFooter />
      <NursingStickyCta />
    </main>
  );
}
