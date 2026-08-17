import type { Metadata } from "next";

import { NursingSubPage, subPageLd, type NursingSubPageContent } from "@/components/nursing-subpage";
import { Activity, Clipboard, Clock, Refresh, Syringe } from "@/components/nursing-icons";
import { SITE_URL } from "@/lib/seo";

const TITLE = "Nurse and Caregiver After Hospital Discharge | Portea Medical";
const DESCRIPTION =
  "Wound care, medication management, physiotherapy, and daily support at home after discharge, coordinated by a health manager who has the team ready before your family member comes home.";
const HERO_IMAGE = "/post-discharge-1.png";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "nurse at home after surgery",
    "post discharge care at home",
    "home nursing after hospital",
    "post surgical recovery at home",
    "wound care at home",
    "stroke recovery care at home India",
  ],
  alternates: { canonical: "/post-discharge" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Portea",
    url: `${SITE_URL}/post-discharge`,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: HERO_IMAGE, width: 1200, height: 630, alt: "A Portea nurse supporting an older man beside a hospital bed set up at home after discharge" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [HERO_IMAGE] },
};

const content: NursingSubPageContent = {
  slug: "post-discharge",
  urgency: "Discharge in the next 72 hours? Share the details now so we can have the team ready.",
  hero: {
    tag: "Post-hospital recovery at home",
    h1Lead: "A nurse and caregiver ready",
    h1Accent: "before your family member comes home",
    desc: "Wound care, medication management, physiotherapy, and daily support, all coordinated by a health manager who turns discharge papers into a practical recovery plan.",
    image: { src: HERO_IMAGE, alt: "A Portea nurse supporting an older man beside a hospital bed set up at home after discharge" },
    badges: [
      { icon: Clock, label: "Team ready before discharge" },
      { icon: Syringe, label: "Nurse, caregiver, and physio" },
      { icon: Refresh, label: "Replacement guarantee" },
    ],
  },
  why: {
    label: "Why Portea for recovery",
    title: "The first week at home is the hardest. Your team should be ready for it.",
    sub: "Your health manager turns the discharge summary into a practical plan, places and trains the right caregivers, and monitors recovery week over week.",
    cards: [
      {
        icon: Clock,
        title: "Care plan ready before discharge day",
        body: "Share the discharge date and procedure. Your health manager has the plan, the team, and any equipment scheduled before the patient comes home.",
      },
      {
        icon: Syringe,
        title: "Nurse, caregiver, and physio under one plan",
        body: "No juggling three vendors. Your health manager coordinates every visit, trains the caregiver on wound care and medication schedules, and keeps everything in one plan.",
      },
      {
        icon: Clipboard,
        title: "Your health manager stays involved",
        body: "Your health manager checks in regularly with you and your caregiver to understand how recovery is going and coaches your caregiver based on your feedback.",
      },
      {
        icon: Activity,
        title: "Adjusts if recovery is harder than expected",
        body: "If pain, mobility, or wound healing looks different at home than on paper, the plan is adjusted. Your health manager's regular check-ins exist for exactly this.",
      },
    ],
  },
  how: {
    title: "From discharge date to recovery at home",
    sub: "The earlier you reach out, the more we can have ready before the patient comes home.",
    steps: [
      { title: "Tell your health manager about the case", body: "Share the discharge date, procedure, and your city. Your health manager turns the discharge papers into practical next steps." },
      { title: "We match the right nurse and caregiver", body: "Based on the procedure and recovery needs, your health manager selects the right clinicians and schedules equipment delivery." },
      { title: "Team ready for day one at home", body: "Your health manager trains the caregiver on the patient's case, schedules nurse visits and physiotherapy, and has everything in place before discharge." },
      { title: "Recovery monitored and adjusted", body: "Regular updates on progress. Your health manager adjusts the plan as recovery evolves and replaces the caregiver if needed." },
    ],
  },
  trust: {
    label: "Families who chose Portea",
    title: "The notes we value most are the ones we did not ask for",
    // The first covers care starting on discharge night and the family living in
    // another city, which are the two things this page promises.
    testimonials: [
      {
        quote:
          "Rama looked after my father from the night of discharge. She is responsible, punctual and confident in her role as a night nurse, and at the same time compassionate and caring. She formed a good rapport with my 86 year old father. It is such a relief to have Rama around him, as I stay in a different city.",
        source: "Family member, Kolkata · Night nursing after hospital discharge",
      },
      {
        quote:
          "Sagar was very prompt in his responses, and in coordinating with the patient and attender, making everything easy. I could concentrate on my recovery without any external worries. Sangeetha was very calm, prompt in her actions and very attentive to all my needs, be it medicines or exercises. There was such a comfort level with her. I never felt she was an outsider.",
        source: "Prabha I., Mumbai · Nursing Attendant during recovery, August 2026",
      },
      {
        quote:
          "Ms. Abhinaya was caring and knowledgeable on the medical front. She took good care of my mother, aged 72 years, after a minor surgery. We were relieved that my mother was in safe care.",
        source: "Prema Sekaran D. · Nursing after surgery",
      },
      {
        quote:
          "A quick note of gratitude to the Portea team. The service and the attendant were really good, and offered us great relief and assistance post the surgery. Many thanks for your help.",
        source: "Manu Chandra, Mumbai · Post-surgical care at home",
      },
    ],
    stats: [
      { val: "10,000+", lbl: "Clinicians in our network" },
      { val: "135+", lbl: "Cities across India" },
      { val: "100+", lbl: "Hospital partnerships" },
    ],
  },
  form: {
    subtitle: "Share a few details. Your health manager will call to understand the case and have the recovery team ready before discharge.",
    cityPlaceholder: "Patient's city",
  },
  faqs: [
    {
      q: "Can you be ready before my family member is discharged?",
      a: "Yes, if you share the discharge date and procedure in advance. Your health manager will have the plan, the caregiver, nurse visits, physiotherapy, and any equipment ready before the patient comes home.",
    },
    {
      q: "Is this only for the first few weeks, or can it continue?",
      a: "It is most useful in the first recovery phase, but the plan can continue or transition into managed elder care if recovery takes longer or reveals ongoing needs.",
    },
    {
      q: "What if recovery is harder at home than expected?",
      a: "Your health manager adjusts the plan. If pain, mobility, or wound healing looks different at home than on paper, caregiver hours, nursing frequency, and physiotherapy schedules are all adjusted. Your health manager's regular check-ins exist for exactly this.",
    },
    {
      q: "What if the caregiver is not a good fit?",
      a: "Your health manager replaces them. A handover summary means the new caregiver arrives prepared with the full case history and recovery plan.",
    },
    {
      q: "Is Portea available in our city?",
      a: "Portea operates across 135+ cities in India. Share the patient's location when you reach out and we will confirm availability for your area.",
    },
    {
      q: "What does the health manager do?",
      a: "Your health manager is a licensed clinician who turns the discharge summary into a practical recovery plan, matches and trains the right nurse and caregiver, coordinates physiotherapy and equipment, monitors recovery progress, and keeps your family updated. They are your single point of contact.",
    },
  ],
  final: {
    title: "Get a free assessment",
    sub: "Share the discharge date and procedure. A health manager will call to have the recovery team ready before your family member comes home.",
  },
};

const ld = subPageLd(content, {
  siteUrl: SITE_URL,
  name: "Portea Post-Discharge Nursing and Recovery Care at Home",
  description: DESCRIPTION,
  specialty: ["Nursing", "Rehabilitation", "Home Care"],
  breadcrumb: "Post-Discharge Care",
});

export default function NursingPostDischargePage() {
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
