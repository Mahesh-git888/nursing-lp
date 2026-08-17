import type { Metadata } from "next";

import { NursingSubPage, subPageLd, type NursingSubPageContent } from "@/components/nursing-subpage";
import { Clipboard, GradCap, HandHeart, Refresh, ShieldCheck } from "@/components/nursing-icons";
import { SITE_URL } from "@/lib/seo";

const TITLE = "Trained Caregiver for Elderly Parents at Home | Portea Medical";
const DESCRIPTION =
  "A nursing attendant matched to your parent's routine, language, and mobility, placed and trained by a dedicated health manager. Background-verified, replacement guarantee, 135+ Indian cities.";
const HERO_IMAGE = "/elder-care-1.webp";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "caregiver for elderly parents",
    "nursing attendant for elderly",
    "elder care at home",
    "attendant for old age care",
    "full time caregiver for parents",
    "home care for ageing parents India",
  ],
  alternates: { canonical: "/elder-care" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Portea",
    url: `${SITE_URL}/elder-care`,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: HERO_IMAGE, width: 1200, height: 630, alt: "A Portea caregiver supporting an elderly woman at home" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [HERO_IMAGE] },
};

const content: NursingSubPageContent = {
  slug: "elder-care",
  hero: {
    tag: "Trained caregivers for elderly parents",
    h1Lead: "A trained caregiver for your ageing parent,",
    h1Accent: "with a health manager who stays involved",
    desc: "A nursing attendant matched to your parent's routine, language, and mobility level. Placed and trained on their specific needs by a dedicated health manager who monitors care and keeps your family updated.",
    image: { src: HERO_IMAGE, alt: "A Portea caregiver helping an elderly woman at home" },
    badges: [
      { icon: ShieldCheck, label: "Background-verified" },
      { icon: GradCap, label: "Trained on your parent's case" },
      { icon: Refresh, label: "Replacement guarantee" },
    ],
  },
  why: {
    label: "Why Portea",
    title: "Your caregiver is trained, managed, and monitored",
    sub: "Every caregiver is placed by a health manager who knows your parent's case and stays involved throughout.",
    cards: [
      {
        icon: HandHeart,
        title: "Matched to your parent's routine",
        body: "Your health manager selects a caregiver based on your parent's condition, mobility, language, daily schedule, and household.",
      },
      {
        icon: GradCap,
        title: "Your caregiver is trained on your parent's condition",
        body: "Your health manager trains your caregiver on your parent's medications, mobility limits, dietary needs, and daily routine before they start. The caregiver reads the full care plan before day one.",
      },
      {
        icon: Clipboard,
        title: "Your health manager stays involved",
        body: "Your health manager checks in regularly with you and your caregiver to understand how things are going and coaches your caregiver based on your feedback.",
      },
      {
        icon: Refresh,
        title: "Replaced if the fit is not right",
        body: "If the caregiver is not working out for any reason, your health manager sources and trains a replacement. A handover summary means the new caregiver arrives prepared.",
      },
    ],
  },
  how: {
    title: "From your first call to a caregiver at home",
    sub: "Your health manager handles the matching, placement, training, and ongoing monitoring.",
    steps: [
      { title: "Tell your health manager about your parent", body: "Share their daily routine, mobility, medications, and what kind of support would help the most." },
      { title: "We match a trained, verified caregiver", body: "Based on condition, routine, language, and household, your health manager selects the right person from Portea's network." },
      { title: "Your health manager places and trains them", body: "The caregiver is introduced at home and trained on your parent's specific case. The care routine is set from day one." },
      { title: "Ongoing monitoring and support", body: "Weekly updates on meals, medications, mood, and any changes. Your health manager adjusts the plan and replaces the caregiver if needed." },
    ],
  },
  trust: {
    label: "Families who chose Portea",
    title: "The notes we value most are the ones we did not ask for",
    // The first is direct evidence for the replacement card above, which counts
    // for more than us asserting the same thing.
    testimonials: [
      {
        quote:
          "Finding a suitable replacement at short notice was proving to be quite difficult, and I was genuinely concerned about how we would manage. Your proactive approach and willingness to step in and arrange a caretaker at short notice was extremely helpful and reassuring. Ashwini was extremely caring, attentive, patient and responsible, and took genuine interest in my mother's comfort and well-being.",
        source: "Ramkumar K.S., Mumbai · Nursing Attendant, August 2026",
      },
      {
        // Trimmed from a longer letter. The original opens by saying the father
        // has since passed away; that line is not reproduced here. Check with
        // Akshita before this goes live.
        quote:
          "I am writing to express my deepest gratitude to Portea for the caretaker services provided to my father over the past four years. I would especially like to commend Mr. Pravin and Mr. Chetan for their unwavering dedication, kindness and professionalism. They carried out their duties with immense patience, courtesy and genuine compassion, which brought great comfort to my father and our entire family. I sincerely appreciate your prompt responsiveness and seamless communication whenever I reached out to your team.",
        source: "Dr. Mohan D., Mumbai · Nursing Attendant, four years of care",
      },
      {
        quote:
          "This is an expression of sincere appreciation towards the services rendered by Mr Jeemon, Portea Manager. He has been very supportive. He is polite and professional in his dealing and we hope and look forward to a similar experience in the future as well.",
        source: "Krishna Swamy Rajgopalan, Pune · Home nursing",
      },
    ],
    stats: [
      { val: "10,000+", lbl: "Clinicians in our network" },
      { val: "135+", lbl: "Cities across India" },
      { val: "2M+", lbl: "Patients served since 2013" },
    ],
  },
  form: {
    subtitle: "Share a few details. Your health manager will call to understand your parent's needs and recommend the right caregiver.",
    cityPlaceholder: "Your parent's city",
  },
  faqs: [
    {
      q: "How are caregivers matched and trained?",
      a: "Every caregiver is matched to your parent's routine, condition, language, and home. Your health manager trains them on the full care plan before day one and monitors care quality on an ongoing basis.",
    },
    {
      q: "What if the caregiver is not a good fit?",
      a: "Your health manager replaces them. A handover summary is prepared so the new caregiver arrives ready. You should not have to repeat the medication list or start the search over.",
    },
    {
      q: "I live abroad. Can I arrange this for my parent?",
      a: "Yes. Your health manager becomes your single point of contact, sends written updates every week, and is reachable across time zones. You manage one relationship instead of coordinating from a distance.",
    },
    {
      q: "Is Portea available in our city?",
      a: "Portea operates across 135+ cities in India. Share your parent's location when you reach out and we will confirm availability for your area.",
    },
    {
      q: "Is there a lock-in or contract?",
      a: "No. You can adjust, pause, or stop care at any time. Your health manager walks you through everything before any commitment.",
    },
    {
      q: "What does the health manager do?",
      a: "Your health manager is a licensed clinician who assesses your parent's needs, matches and trains the right caregiver, coordinates any additional services such as nursing, physiotherapy, and lab tests, monitors care quality, and sends your family regular updates. They are your single point of contact.",
    },
  ],
  final: {
    title: "Get a free assessment for your parent",
    sub: "Tell us about your parent's needs. A health manager will call to recommend the right caregiver.",
  },
};

const ld = subPageLd(content, {
  siteUrl: SITE_URL,
  name: "Portea Elder Care Attendants at Home",
  description: DESCRIPTION,
  specialty: ["Geriatrics", "Nursing", "Home Care"],
  breadcrumb: "Elder Care",
});

export default function NursingElderCarePage() {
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
