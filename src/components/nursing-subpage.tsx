// Shared shell for the three /nursing sub-pages (elder care, dementia,
// post-discharge). The three pages are structurally identical and differ only
// in copy, so the layout lives here once and each route supplies its content.
// Same theme tokens, form, and webhook as the main /nursing landing page.

import Image from "next/image";
import Link from "next/link";

import { NursingLeadForm } from "@/components/nursing-lead-form";
import { NursingFooter } from "@/components/nursing-footer";
import { NursingStickyCta } from "@/components/nursing-sticky-cta";
import { Reveal } from "@/components/reveal";
import { TestimonialMarquee } from "@/components/testimonial-marquee";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/nursing-contact";

export type NursingSubPageSlug = "elder-care" | "dementia" | "post-discharge";

type Icon = (props: { className?: string }) => React.ReactElement;

export type NursingSubPageContent = {
  slug: NursingSubPageSlug;
  /** Optional tinted banner above the H1. Only post-discharge uses this. */
  urgency?: string;
  hero: {
    tag: string;
    h1Lead: string;
    h1Accent: string;
    desc: string;
    image: { src: string; alt: string };
    badges: { icon: Icon; label: string }[];
  };
  why: {
    label: string;
    title: string;
    sub: string;
    cards: { icon: Icon; title: string; body: string }[];
  };
  how: {
    title: string;
    sub: string;
    steps: { title: string; body: string }[];
  };
  trust: {
    label: string;
    title: string;
    testimonials: { quote: string; source: string }[];
    stats: { val: string; lbl: string }[];
  };
  form: { subtitle: string; cityPlaceholder: string };
  faqs: { q: string; a: string }[];
  final: { title: string; sub: string };
};

const SUBPAGE_NAV: { slug: NursingSubPageSlug; href: string; label: string }[] = [
  { slug: "elder-care", href: "/elder-care", label: "Elder care" },
  { slug: "dementia", href: "/dementia", label: "Dementia care" },
  { slug: "post-discharge", href: "/post-discharge", label: "Post-discharge" },
];

const btnPrimary = "btn btn-primary px-7 py-3.5 text-[15px] sm:px-8 sm:py-4 sm:text-base";
const btnSecondary = "btn btn-secondary px-7 py-3.5 text-[15px] sm:px-8 sm:py-4 sm:text-base";

export function NursingSubPage({ content }: { content: NursingSubPageContent }) {
  const { hero, why, how, trust, form, faqs, final } = content;

  return (
    <main className="bg-white text-[var(--portea-ink-soft)]">
      {/* NAV */}
      <nav className="sticky top-0 z-40 border-b border-[var(--portea-line)] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-5 py-3 sm:px-6 sm:py-3.5">
          <a href="https://www.portea.com" aria-label="Portea" className="flex shrink-0 items-center">
            <Image src="/portea-logo.svg" alt="Portea" width={112} height={27} priority className="h-6 w-auto sm:h-7" />
          </a>
          <div className="hidden items-center gap-6 lg:flex xl:gap-7">
            <Link href="/" className="text-sm font-medium text-[var(--portea-muted)] transition hover:text-[var(--portea-teal)]">
              Nursing at home
            </Link>
            {SUBPAGE_NAV.map((l) =>
              l.slug === content.slug ? (
                <span key={l.slug} aria-current="page" className="text-sm font-semibold text-[var(--portea-teal)]">
                  {l.label}
                </span>
              ) : (
                <Link key={l.slug} href={l.href} className="text-sm font-medium text-[var(--portea-muted)] transition hover:text-[var(--portea-teal)]">
                  {l.label}
                </Link>
              ),
            )}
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
              Portea · <strong className="text-[var(--portea-teal-dark)]">{hero.tag}</strong>
            </span>

            {content.urgency ? (
              <p className="mt-5 rounded-xl border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-sm font-semibold leading-6 text-[#b91c1c]">
                {content.urgency}
              </p>
            ) : null}

            <h1 className="mt-4 text-[1.8rem] leading-[1.16] text-[var(--portea-ink)] sm:mt-6 sm:text-[2.5rem] lg:text-[2.9rem]">
              {hero.h1Lead}{" "}
              <em className="accent-underline not-italic text-[var(--portea-teal-dark)]">{hero.h1Accent}</em>
            </h1>
            <p className="mt-3 max-w-xl text-[15.5px] leading-[1.7] text-[var(--portea-ink-soft)] sm:mt-5 sm:text-lg">{hero.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3">
              <a href="#form" className={btnPrimary}>Get a free assessment</a>
              <a href={PHONE_HREF} className={btnSecondary}>Call {PHONE_DISPLAY}</a>
            </div>
          </Reveal>
          {/* Photo with the lead form directly under it, so the form is in the
              first fold. Reversed on phones so the form comes first there. */}
          <Reveal className="flex w-full flex-col-reverse gap-4 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:flex-col lg:gap-3">
            <div className="overflow-hidden rounded-[1.5rem] border border-white bg-white p-2 shadow-[0_24px_50px_-30px_rgba(13,34,34,0.35)]">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.15rem] lg:aspect-[16/6]">
                <Image src={hero.image.src} alt={hero.image.alt} fill sizes="(max-width: 1024px) 92vw, 520px" className="object-cover" priority />
              </div>
            </div>
            <div>
              <NursingLeadForm
                compact
                subtitle={form.subtitle}
                cityPlaceholder={form.cityPlaceholder}
                source={content.slug}
              />
            </div>
          </Reveal>

          {/* Third grid child so the DOM order is text, form, badges. On phones
              that puts the form before the badges; at lg the explicit placement
              pins the badges under the CTAs in the left column. */}
          <Reveal className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <div
              className={`grid grid-cols-1 gap-x-5 gap-y-3.5 border-t border-[var(--portea-teal-line)] pt-6 ${hero.badges.length % 2 === 0 ? "sm:grid-cols-2" : "sm:grid-cols-1"}`}
            >
              {hero.badges.map((b) => (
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

      {/* WHY PORTEA */}
      <section className="mx-auto max-w-[1120px] px-5 py-14 sm:px-6 sm:py-20">
        <Reveal>
          <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--portea-teal-dark)]">{why.label}</div>
          <h2 className="mt-3 max-w-3xl text-[1.95rem] leading-[1.18] text-[var(--portea-ink)] sm:text-[2.45rem]">{why.title}</h2>
          <p className="mt-3 max-w-2xl text-[16px] leading-7 text-[var(--portea-ink-soft)] sm:text-[17px]">{why.sub}</p>
        </Reveal>
        <div className="mt-9 grid gap-4 sm:mt-10 sm:grid-cols-2">
          {why.cards.map((c) => (
            <Reveal key={c.title}>
              <div className="group lift h-full rounded-2xl border border-[var(--portea-line)] bg-white p-6 hover:border-[var(--portea-teal-line)] hover:shadow-[0_18px_40px_-24px_rgba(13,34,34,0.35)] sm:p-7">
                <span className="icon-tile flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--portea-teal-soft)] text-[var(--portea-teal)]">
                  <c.icon className="h-8 w-8" />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-[var(--portea-ink)]">{c.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-[var(--portea-ink-soft)]">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="scroll-mt-20 bg-[var(--portea-cream)]">
        <div className="mx-auto max-w-[1120px] px-5 py-14 text-center sm:px-6 sm:py-20">
          <Reveal>
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--portea-teal-dark)]">How it works</div>
            <h2 className="mt-3 text-[1.95rem] leading-[1.18] text-[var(--portea-ink)] sm:text-[2.45rem]">{how.title}</h2>
            <p className="mx-auto mt-3 max-w-xl text-[16px] leading-7 text-[var(--portea-ink-soft)] sm:text-[17px]">{how.sub}</p>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {how.steps.map((s, i) => (
              <Reveal key={s.title}>
                <div className="group text-center">
                  <div className="icon-tile mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--portea-teal)] text-2xl font-bold text-white">
                    {i + 1}
                  </div>
                  <h3 className="mt-4 text-[16px] font-semibold text-[var(--portea-ink)]">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-[250px] text-[14.5px] leading-[1.7] text-[var(--portea-ink-soft)]">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST. Tinted full-width band so the testimonials read as a distinct,
          highlighted section rather than more body copy. */}
      <section className="bg-[var(--portea-teal-soft)]">
        <div className="mx-auto max-w-[1120px] px-5 py-14 text-center sm:px-6 sm:py-20">
        <Reveal>
          <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--portea-teal-dark)]">{trust.label}</div>
          <h2 className="mt-3 text-[1.95rem] leading-[1.18] text-[var(--portea-ink)] sm:text-[2.45rem]">{trust.title}</h2>
        </Reveal>
        <Reveal>
          <TestimonialMarquee items={trust.testimonials} />
        </Reveal>
        <Reveal>
          <div className="mt-11 flex flex-wrap justify-center gap-x-12 gap-y-8 sm:mt-12 sm:gap-x-14">
            {trust.stats.map((s) => (
              <div key={s.lbl} className="text-center">
                <div className="text-[1.9rem] font-bold text-[var(--portea-teal)] sm:text-[2.1rem]">{s.val}</div>
                <div className="mt-1 text-[13px] text-[var(--portea-ink-soft)]">{s.lbl}</div>
              </div>
            ))}
          </div>
        </Reveal>
        </div>
      </section>

      {/* FORM */}
      <section id="form" className="scroll-mt-20 bg-[var(--portea-cream-deep)] px-5 py-14 sm:px-6 sm:py-20">
        <NursingLeadForm subtitle={form.subtitle} cityPlaceholder={form.cityPlaceholder} source={content.slug} />
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[760px] px-5 py-14 sm:px-6 sm:py-20">
        <Reveal>
          <h2 className="text-center text-[1.95rem] leading-[1.18] text-[var(--portea-ink)] sm:text-[2.45rem]">Common questions</h2>
        </Reveal>
        <div className="mt-8 space-y-3 sm:mt-10">
          {faqs.map((f, i) => (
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

      {/* RELATED PAGES */}
      <section className="mx-auto max-w-[1120px] px-5 pb-14 sm:px-6 sm:pb-20">
        <Reveal>
          <div className="rounded-2xl border border-[var(--portea-line)] bg-[var(--portea-cream)] p-6 text-center sm:p-7">
            <h2 className="text-[15px] font-semibold text-[var(--portea-ink)]">Looking for something else?</h2>
            <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:gap-3">
              <Link href="/" className="rounded-lg border border-[var(--portea-line)] bg-white px-4 py-2 text-[13.5px] font-semibold text-[var(--portea-teal-dark)] transition hover:border-[var(--portea-teal)]">
                All caregivers and nurses
              </Link>
              {SUBPAGE_NAV.filter((l) => l.slug !== content.slug).map((l) => (
                <Link key={l.slug} href={l.href} className="rounded-lg border border-[var(--portea-line)] bg-white px-4 py-2 text-[13.5px] font-semibold text-[var(--portea-teal-dark)] transition hover:border-[var(--portea-teal)]">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[var(--portea-teal-dark)] px-5 py-14 text-center sm:px-6 sm:py-20">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-[1.95rem] leading-[1.18] text-white sm:text-[2.45rem]">{final.title}</h2>
          <p className="mx-auto mt-3 max-w-lg text-[15.5px] leading-7 text-white/80 sm:text-base">{final.sub}</p>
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

/** Shared JSON-LD builders so every sub-page emits the same schema shape. */
export function subPageLd(
  content: NursingSubPageContent,
  opts: { siteUrl: string; name: string; description: string; specialty: string[]; breadcrumb: string },
) {
  const url = `${opts.siteUrl}/${content.slug}`;
  return {
    service: {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      name: opts.name,
      url,
      logo: `${opts.siteUrl}/portea-logo.svg`,
      telephone: PHONE_DISPLAY,
      areaServed: "IN",
      medicalSpecialty: opts.specialty,
      description: opts.description,
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      provider: { "@type": "Organization", name: "Portea Medical", url: opts.siteUrl },
    },
    faq: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: opts.siteUrl },
        { "@type": "ListItem", position: 2, name: "Nursing and Caregivers", item: opts.siteUrl },
        { "@type": "ListItem", position: 3, name: opts.breadcrumb, item: url },
      ],
    },
  };
}
