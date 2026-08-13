import type { Metadata } from "next";

import { NursingSubPage, subPageLd, type NursingSubPageContent } from "@/components/nursing-subpage";
import { Brain, Clipboard, Clock, Refresh, ShieldCheck } from "@/components/nursing-icons";
import { SITE_URL } from "@/lib/seo";

const TITLE = "Dementia-Trained Caregivers at Home | Portea Medical";
const DESCRIPTION =
  "Caregivers trained by the Dementia India Alliance on sundowning, repetition, and resistance, placed by a health manager who shapes the routine around your parent's triggers. 135+ Indian cities.";
const HERO_IMAGE = "/dementia-2.png";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "dementia caregiver at home",
    "dementia care India",
    "alzheimers home care",
    "memory care attendant",
    "caregiver for dementia patient",
    "sundowning care at home",
  ],
  alternates: { canonical: "/dementia" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Portea",
    url: `${SITE_URL}/dementia`,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: HERO_IMAGE, width: 1200, height: 630, alt: "A Portea caregiver looking through a photo album with an elderly man" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [HERO_IMAGE] },
};

const content: NursingSubPageContent = {
  slug: "dementia",
  hero: {
    tag: "Specialist dementia caregivers",
    h1Lead: "A dementia-trained caregiver who",
    h1Accent: "brings calm into the room",
    desc: "Caregivers trained by the Dementia India Alliance on sundowning, repetition, resistance, and structured daily routines. Placed by a health manager who understands your parent's stage and keeps your family informed.",
    image: { src: HERO_IMAGE, alt: "A Portea caregiver looking through a photo album with an elderly man at home" },
    badges: [
      { icon: Brain, label: "Dementia India Alliance trained" },
      { icon: ShieldCheck, label: "Specialist readiness check" },
      { icon: Refresh, label: "Replacement guarantee" },
    ],
  },
  why: {
    label: "Why Portea for dementia",
    title: "Caregivers trained for what dementia actually looks like at home",
    sub: "A generic attendant cannot handle sundowning, agitation, or refusal to eat. Portea caregivers are trained specifically for dementia behaviour, and your health manager stays involved throughout.",
    cards: [
      {
        icon: Brain,
        title: "Trained by the Dementia India Alliance",
        body: "Every dementia caregiver goes through specialist training on cognitive stimulation therapy, behaviour management, safety protocols, and communication techniques for patients who repeat, wander, or resist.",
      },
      {
        icon: ShieldCheck,
        title: "Specialist readiness check before placement",
        body: "Beyond background verification, every dementia caregiver clears a readiness check specific to your parent's stage and behaviours before they step into your home.",
      },
      {
        icon: Clock,
        title: "Schedule shaped around triggers",
        body: "Your health manager captures when confusion or agitation tends to rise and builds the caregiver's schedule and daily routine around those patterns.",
      },
      {
        icon: Clipboard,
        title: "Your health manager stays involved",
        body: "Your health manager checks in regularly with you and your caregiver to understand how things are going, coaches your caregiver based on your feedback, and tracks trigger patterns over weeks as the condition evolves.",
      },
    ],
  },
  how: {
    title: "From your first call to a dementia-trained caregiver at home",
    sub: "Your health manager handles the assessment, caregiver matching, training, and ongoing monitoring.",
    steps: [
      { title: "Share what feels hardest right now", body: "Tell us what made you reach out: wandering, agitation, refusing to eat, or the emotional weight on your family." },
      { title: "We match a dementia-trained caregiver", body: "Your health manager selects a caregiver who has cleared the specialist readiness check and fits your parent's stage and behaviour patterns." },
      { title: "Your health manager places and trains them", body: "The caregiver is introduced at home and trained on your parent's triggers, communication style, daily routine, and safety needs." },
      { title: "Ongoing monitoring and adjustment", body: "Regular updates on triggers and what is helping. Your health manager adjusts the plan as the condition evolves and replaces the caregiver if needed." },
    ],
  },
  trust: {
    label: "Families who chose Portea",
    title: "The notes we value most are the ones we did not ask for",
    testimonials: [
      {
        quote: "He handles every difficult situation that dementia brings, day after day, and the medical team kept cross-checking the care throughout. Having him there has given me genuine peace of mind about my father's daily routine.",
        source: "Son of a dementia patient, sent to their health manager",
      },
      {
        quote: "Within a couple of weeks we saw a real improvement in their cognition and a slowing of the progression. They even began writing down how they feel, something they had never done before.",
        source: "Son, parents in early-stage dementia, Bangalore",
      },
    ],
    stats: [
      { val: "10,000+", lbl: "Clinicians in our network" },
      { val: "135+", lbl: "Cities across India" },
      { val: "2M+", lbl: "Patients served since 2013" },
    ],
  },
  form: {
    subtitle: "Tell us about your parent's situation. Your health manager will call to understand their stage and recommend the right dementia-trained caregiver.",
    cityPlaceholder: "Your parent's city",
  },
  faqs: [
    {
      q: "Are caregivers really trained in dementia care?",
      a: "Yes. Every dementia caregiver goes through specialist training developed with the Dementia India Alliance, covering behaviour management, cognitive stimulation, and communication techniques, and clears a readiness check before being matched to a family.",
    },
    {
      q: "Can this help if evenings are the hardest time of day?",
      a: "The first conversation captures when confusion or agitation tends to rise. Your health manager shapes the caregiver's schedule and daily routine around those patterns at your home.",
    },
    {
      q: "What if the caregiver is not a good fit?",
      a: "Your health manager replaces them. A handover summary means the new caregiver arrives prepared with your parent's triggers, routine, and communication preferences.",
    },
    {
      q: "Will the family still stay involved after care starts?",
      a: "Your family gets regular updates on triggers and what is helping, plus a call from your health manager every week. The plan adjusts as the picture at home becomes clearer.",
    },
    {
      q: "Is Portea available in our city?",
      a: "Portea operates across 135+ cities in India. Share your parent's location when you reach out and we will confirm availability for your area.",
    },
    {
      q: "What does the health manager do?",
      a: "Your health manager is a licensed clinician who assesses your parent's stage, matches the right dementia-trained caregiver, trains them on your parent's specific triggers and routines, monitors care quality, and adjusts the approach as the condition evolves. They are your single point of contact.",
    },
  ],
  final: {
    title: "Get a free assessment for your parent",
    sub: "Tell us what has been hardest. A health manager will call to recommend the right dementia-trained caregiver.",
  },
};

const ld = subPageLd(content, {
  siteUrl: SITE_URL,
  name: "Portea Dementia Care at Home",
  description: DESCRIPTION,
  specialty: ["Geriatrics", "Neurologic", "Nursing", "Home Care"],
  breadcrumb: "Dementia Care",
});

export default function NursingDementiaPage() {
  return (
    <>
      <noscript>
        <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
      </noscript>

      <NursingSubPage content={content} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld.service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld.breadcrumb) }} />
    </>
  );
}
