"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { isValidIndianMobile, sanitizePhoneInput } from "@/lib/phone";
import { pushDataLayerEvent } from "@/lib/gtm";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/nursing-contact";
import { readAttribution } from "@/lib/utm";

const NEED_OPTIONS = [
  { value: "", label: "Select" },
  { value: "Nursing Attendant", label: "Nursing Attendant" },
  { value: "Nurse", label: "Nurse" },
  { value: "Physiotherapist", label: "Physiotherapist" },
  { value: "Care Manager", label: "Care Manager" },
  { value: "Not sure", label: "I don't know" },
];

const DURATION_OPTIONS = [
  { value: "", label: "Select" },
  { value: "A few days", label: "A few days" },
  { value: "A few weeks", label: "A few weeks" },
  { value: "A few months", label: "A few months" },
  { value: "Long-term", label: "Long-term" },
  { value: "Not sure", label: "I don't know" },
];

const inputBase =
  "w-full rounded-lg border border-[var(--portea-line)] bg-white px-3.5 text-[15px] text-[var(--portea-ink)] outline-none transition focus:border-[var(--portea-teal)] focus:ring-2 focus:ring-[var(--portea-teal)]/15";
const inputClass = `${inputBase} py-3`;
const inputCompact = `${inputBase} py-2.5`;

const DEFAULT_SUBTITLE =
  "Share a few details. Your health manager will call to understand your parent's needs and recommend the right caregiver.";

export function NursingLeadForm({
  subtitle = DEFAULT_SUBTITLE,
  cityPlaceholder = "Your parent's city",
  /** Which nursing page this form sits on. Sent to ops so the dialer agent
      knows what the caller was reading, and used as the GTM form name. */
  source = "main",
  /** Hero variant: same five fields, but tighter spacing and full column width
      so it sits under the hero photo inside the first fold. */
  compact = false,
  heading = "Get a free assessment",
}: {
  subtitle?: string;
  cityPlaceholder?: string;
  source?: string;
  compact?: boolean;
  heading?: string;
} = {}) {
  // Unique per instance, so the hero form and the form lower down do not share
  // element ids and break their label associations.
  const router = useRouter();
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [need, setNeed] = useState("");
  const [duration, setDuration] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const startedRef = useRef(false);

  function onFirstFocus() {
    if (startedRef.current) return;
    startedRef.current = true;
    // form_name stays "nursing_lp" so existing GTM triggers keep firing;
    // nursing_page splits the funnel by landing page.
    pushDataLayerEvent("form_start", { form_name: "nursing_lp", nursing_page: source });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const name = fullName.trim();
    const ph = phone.trim();
    const c = city.trim();
    if (!name) return setError("Please enter your name.");
    if (!isValidIndianMobile(ph))
      return setError("Please enter a valid 10-digit Indian mobile number.");
    if (!c) return setError("Please enter your city.");

    setStatus("submitting");
    try {
      const res = await fetch("/api/v1/nursing-intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: name,
          phone: ph,
          city: c,
          need,
          duration,
          source,
          attribution: readAttribution(),
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Something went wrong. Please call us instead.");
      }
      // The lead reached ops. Hand off to /thank-you, which fires the Google
      // Ads conversion. Keeping the conversion on its own URL gives Hiveminds a
      // stable page to trigger on, and means a failed submit can never record
      // one. `from` carries which page converted.
      //
      // The inline confirmation is still set, so a slow or blocked navigation
      // leaves the visitor with a clear result rather than a stuck button.
      setStatus("done");
      router.push(`/thank-you?from=${encodeURIComponent(source)}`);
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Please try again or call us.");
    }
  }

  if (status === "done") {
    return (
      <div className={compact ? "w-full rounded-2xl border border-[var(--portea-teal-line)] bg-white p-6 text-center shadow-[0_14px_38px_-24px_rgba(13,34,34,0.5)]" : "mx-auto max-w-[520px] rounded-2xl border border-[var(--portea-line)] bg-white p-10 text-center shadow-[0_4px_24px_rgba(0,0,0,0.06)]"}>
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--portea-teal-soft)] text-[var(--portea-teal-dark)]">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l4.5 4.5L19 7" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-[var(--portea-ink)]">Thank you. We have your request.</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--portea-ink-soft)]">
          A Portea health manager will call you shortly to understand your parent&apos;s needs and
          recommend the right caregiver. If it is urgent, call{" "}
          <a href={PHONE_HREF} className="font-semibold text-[var(--portea-teal-dark)]">{PHONE_DISPLAY}</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={onFirstFocus}
      noValidate
      className={
        compact
          ? "w-full rounded-2xl border border-[var(--portea-teal-line)] bg-white p-5 shadow-[0_14px_38px_-24px_rgba(13,34,34,0.5)] sm:p-6"
          : "mx-auto max-w-[520px] rounded-2xl border border-[var(--portea-line)] bg-white p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] sm:p-10"
      }
    >
      <h2 className={compact ? "text-[1.15rem] text-[var(--portea-ink)]" : "text-center text-2xl font-extrabold text-[var(--portea-ink)]"}>
        {heading}
      </h2>
      <p className={compact ? "mt-1 text-[13px] leading-5 text-[var(--portea-ink-soft)]" : "mx-auto mt-1.5 max-w-md text-center text-sm leading-6 text-[var(--portea-ink-soft)]"}>
        {subtitle}
      </p>

      <div className={compact ? "mt-4 space-y-3" : "mt-6 space-y-4"}>
        <div>
          <label htmlFor={fid("name")} className={compact ? "mb-1 block text-[12.5px] font-semibold text-[var(--portea-ink)]" : "mb-1.5 block text-[13px] font-semibold text-[var(--portea-ink)]"}>Your name</label>
          <input id={fid("name")} className={compact ? inputCompact : inputClass} value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name" autoComplete="name" />
        </div>

        <div className={compact ? "grid grid-cols-1 gap-2.5 sm:grid-cols-2" : "grid grid-cols-1 gap-3 sm:grid-cols-2"}>
          <div>
            <label htmlFor={fid("phone")} className={compact ? "mb-1 block text-[12.5px] font-semibold text-[var(--portea-ink)]" : "mb-1.5 block text-[13px] font-semibold text-[var(--portea-ink)]"}>Phone number</label>
            <input id={fid("phone")} className={compact ? inputCompact : inputClass} type="tel" inputMode="numeric" autoComplete="tel" value={phone} onChange={(e) => setPhone(sanitizePhoneInput(e.target.value))} placeholder="10-digit mobile" />
          </div>
          <div>
            <label htmlFor={fid("city")} className={compact ? "mb-1 block text-[12.5px] font-semibold text-[var(--portea-ink)]" : "mb-1.5 block text-[13px] font-semibold text-[var(--portea-ink)]"}>City</label>
            <input id={fid("city")} className={compact ? inputCompact : inputClass} value={city} onChange={(e) => setCity(e.target.value)} placeholder={cityPlaceholder} autoComplete="address-level2" />
          </div>
        </div>

        <div className={compact ? "grid grid-cols-1 gap-2.5 sm:grid-cols-2" : "grid grid-cols-1 gap-3 sm:grid-cols-2"}>
          <div>
            <label htmlFor={fid("need")} className={compact ? "mb-1 block text-[12.5px] font-semibold text-[var(--portea-ink)]" : "mb-1.5 block text-[13px] font-semibold text-[var(--portea-ink)]"}>
              What do you need? <span className="font-normal text-[var(--portea-muted)]">Optional</span>
            </label>
            <select id={fid("need")} className={compact ? inputCompact : inputClass} value={need} onChange={(e) => setNeed(e.target.value)}>
              {NEED_OPTIONS.map((o) => (
                <option key={o.label} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={fid("duration")} className={compact ? "mb-1 block text-[12.5px] font-semibold text-[var(--portea-ink)]" : "mb-1.5 block text-[13px] font-semibold text-[var(--portea-ink)]"}>
              For how long? <span className="font-normal text-[var(--portea-muted)]">Optional</span>
            </label>
            <select id={fid("duration")} className={compact ? inputCompact : inputClass} value={duration} onChange={(e) => setDuration(e.target.value)}>
              {DURATION_OPTIONS.map((o) => (
                <option key={o.label} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-4 rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700">{error}</p>
      ) : null}

      <p className={compact ? "mt-3 text-[11px] leading-4 text-[var(--portea-muted)]" : "mt-5 text-xs leading-5 text-[var(--portea-muted)]"}>
        By continuing, I agree that Portea may call me about home care on the number I shared.
      </p>

      <button
        type="submit"
        disabled={status === "submitting"}
        className={`btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 ${compact ? "mt-3 px-5 py-3 text-[15px]" : "mt-4 px-5 py-4 text-base"}`}
      >
        {status === "submitting" ? "Sending..." : "Get a free assessment"}
      </button>

      <p className={compact ? "mt-2.5 text-center text-[12.5px] text-[var(--portea-muted)]" : "mt-4 text-center text-[13px] text-[var(--portea-muted)]"}>
        Or <a href={PHONE_HREF} className="font-semibold text-[var(--portea-teal-dark)]">call {PHONE_DISPLAY}</a>
      </p>
    </form>
  );
}
