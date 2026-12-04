"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CalendarPlus, CheckCircle2, Download, Loader2, Video, ArrowRight, ArrowLeft } from "lucide-react";
import { countries, focusSectors2027, contactDetails } from "@/data/site-content";
import { masterclass, masterclassEnd, formatSession } from "@/data/masterclass";
import { useLocalSessionTime } from "@/components/masterclass/SessionClock";

type Form = {
  fullName: string;
  email: string;
  whatsapp: string;
  country: string;
  buyerType: string;
  sector: string;
  question: string;
  consent: boolean;
  website: string;
};

const empty: Form = {
  fullName: "",
  email: "",
  whatsapp: "",
  country: "",
  buyerType: "",
  sector: "",
  question: "",
  consent: false,
  website: "",
};

type Errors = Partial<Record<keyof Form, string>>;

// Two steps: contact details first, then a few questions about the buyer.
function validateStep1(f: Form): Errors {
  const e: Errors = {};
  if (!f.fullName.trim()) e.fullName = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email.";
  if (f.whatsapp.replace(/\D/g, "").length < 7) e.whatsapp = "Please enter your WhatsApp number with the country code.";
  return e;
}

function validate(f: Form): Errors {
  const e: Errors = validateStep1(f);
  if (!f.country) e.country = "Please choose your country.";
  if (!f.buyerType) e.buyerType = "Please choose one.";
  if (!f.consent) e.consent = "Please accept so we can send you the joining link.";
  return e;
}

// Calendar links: Google Calendar URL and a downloadable .ics file.
const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const CAL_TITLE = `MEEI Program free masterclass: ${masterclass.title}`;
const CAL_DETAILS = `Free live masterclass on ${masterclass.platform} with Dr. Daniel Deji Ayodele and Farel Honvoh.${
  masterclass.joinUrl ? `\nJoin: ${masterclass.joinUrl}` : "\nThe joining link comes by email and WhatsApp before the session."
}\nhttps://chinasummit.meeihub.com/masterclass`;

function googleCalendarUrl() {
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: CAL_TITLE,
    dates: `${stamp(new Date(masterclass.start))}/${stamp(masterclassEnd())}`,
    details: CAL_DETAILS,
    location: masterclass.joinUrl || masterclass.platform,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

function icsHref() {
  const esc = (s: string) => s.replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MEEI Program//Masterclass//EN",
    "BEGIN:VEVENT",
    `UID:${masterclass.id}@chinasummit.meeihub.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(new Date(masterclass.start))}`,
    `DTEND:${stamp(masterclassEnd())}`,
    `SUMMARY:${esc(CAL_TITLE)}`,
    `DESCRIPTION:${esc(CAL_DETAILS)}`,
    `LOCATION:${esc(masterclass.joinUrl || masterclass.platform)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

// window.fbq is declared in components/analytics/MetaPixel.tsx.
export default function MasterclassForm() {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [step, setStep] = useState<1 | 2>(1);
  const local = useLocalSessionTime();

  const next = () => {
    const errs = validateStep1(form);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`mc-${first}`)?.focus();
      return;
    }
    setStep(2);
    // Move focus to the first question of step 2 once it renders.
    requestAnimationFrame(() => document.getElementById("mc-country")?.focus());
  };

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const v = e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      next();
      return;
    }
    const errs = validate(form);
    setErrors(errs);
    const first = Object.keys(errs)[0] as keyof Form | undefined;
    if (first) {
      if (first in validateStep1(form)) setStep(1);
      requestAnimationFrame(() => document.getElementById(`mc-${first}`)?.focus());
      return;
    }
    setStatus("submitting");
    try {
      // Where the visitor came from (ad UTMs), saved with the sign-up.
      const q = new URLSearchParams(window.location.search);
      const source = ["utm_source", "utm_medium", "utm_campaign", "utm_content"]
        .map((k) => (q.get(k) ? `${k}=${q.get(k)}` : ""))
        .filter(Boolean)
        .join("&") || (q.get("fbclid") ? "facebook" : document.referrer || "direct");
      const res = await fetch("/api/masterclass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source }),
      });
      if (!res.ok) throw new Error("failed");
      window.fbq?.("track", "Lead", { content_name: masterclass.id });
      setStatus("success");
      document.getElementById("register")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setStatus("error");
    }
  };

  const input =
    "mt-1 block w-full rounded-sm border border-[var(--border)] bg-[var(--background-elevated)] px-3 py-2.5 text-base sm:text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)]/50 focus:border-[var(--green-bright)] focus:outline-none focus:ring-2 focus:ring-[var(--green-bright)]";
  const label = "block text-sm font-medium text-[var(--text-primary)]";
  const err = (k: keyof Form) =>
    errors[k] ? (
      <p className="mt-1 flex items-center gap-1 text-xs text-[var(--red-hover)]" role="alert">
        <AlertCircle className="h-3 w-3" aria-hidden="true" />
        {errors[k]}
      </p>
    ) : null;

  if (status === "success") {
    const first = form.fullName.trim().split(/\s+/)[0];
    return (
      <div className="space-y-5" role="status" aria-live="polite">
        <div className="text-center">
          <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-[var(--green-bright)]" aria-hidden="true" />
          <h3 className="font-heading text-2xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
            You&apos;re in{first ? `, ${first}` : ""}!
          </h3>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {formatSession(new Date(masterclass.start), masterclass.timeZone)} · {masterclass.timeZoneLabel}
            {local && (
              <>
                <br />
                Your time: {local}
              </>
            )}
          </p>
        </div>

        {masterclass.joinUrl ? (
          <a
            href={masterclass.joinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-sm bg-[var(--green-primary)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--green-bright)]"
          >
            <Video className="h-4 w-4" aria-hidden="true" />
            Your {masterclass.platform} joining link (save it)
          </a>
        ) : (
          <p className="rounded-sm border border-[var(--border)] bg-[var(--background-elevated)] p-3 text-center text-sm text-[var(--text-secondary)]">
            We&apos;ll send your {masterclass.platform} joining link by email and WhatsApp before the session.
          </p>
        )}

        <div className="grid gap-2 sm:grid-cols-2">
          <a
            href={googleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-sm border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--green-bright)]"
          >
            <CalendarPlus className="h-4 w-4 text-[var(--green-bright)]" aria-hidden="true" />
            Add to Google Calendar
          </a>
          <a
            href={icsHref()}
            download="meei-masterclass.ics"
            className="flex items-center justify-center gap-2 rounded-sm border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--green-bright)]"
          >
            <Download className="h-4 w-4 text-[var(--green-bright)]" aria-hidden="true" />
            Calendar file (Apple, Outlook)
          </a>
        </div>

        <div className="border-t border-[var(--border)] pt-4 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            Already thinking about April? See the China–Africa Business &amp; Investment Summit 2027 in Guangzhou.
          </p>
          <Link
            href="/"
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--gold)] hover:underline"
          >
            Discover the summit
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate aria-label="Register for the free masterclass" className="space-y-4">
      {/* Step indicator */}
      <div className="flex items-center gap-3" aria-live="polite">
        <div className="flex flex-1 gap-1.5" aria-hidden="true">
          <span className="h-1 flex-1 rounded-full bg-[var(--gold)]" />
          <span className={`h-1 flex-1 rounded-full ${step === 2 ? "bg-[var(--gold)]" : "bg-white/15"}`} />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Step {step} of 2
        </span>
      </div>

      {status === "error" && (
        <div className="rounded-sm border border-[var(--gold)] bg-[var(--gold)]/10 p-3 text-sm text-[var(--text-secondary)]" role="alert">
          We couldn&apos;t save your registration. Please try again, or write to{" "}
          <a href={`mailto:${contactDetails.email}`} className="text-[var(--green-bright)] hover:underline">
            {contactDetails.email}
          </a>
          .
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
        </label>
      </div>

      {step === 1 ? (
        <>
          <div>
            <label htmlFor="mc-fullName" className={label}>Full name</label>
            <input id="mc-fullName" className={input} autoComplete="name" value={form.fullName} onChange={set("fullName")} aria-invalid={!!errors.fullName} />
            {err("fullName")}
          </div>
          <div>
            <label htmlFor="mc-email" className={label}>Email</label>
            <input id="mc-email" type="email" className={input} autoComplete="email" value={form.email} onChange={set("email")} aria-invalid={!!errors.email} />
            {err("email")}
          </div>
          <div>
            <label htmlFor="mc-whatsapp" className={label}>WhatsApp number</label>
            <input id="mc-whatsapp" type="tel" className={input} autoComplete="tel" placeholder="+234 …" value={form.whatsapp} onChange={set("whatsapp")} aria-invalid={!!errors.whatsapp} />
            {err("whatsapp")}
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[var(--red-primary)] px-6 py-4 font-heading text-base font-semibold uppercase tracking-widest text-white transition-all hover:bg-[var(--red-hover)] active:scale-[0.99]"
          >
            Save my free seat
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </>
      ) : (
        <>
          <div>
            <label htmlFor="mc-country" className={label}>Your country</label>
            <select id="mc-country" className={input} autoComplete="country-name" value={form.country} onChange={set("country")} aria-invalid={!!errors.country}>
              <option value="">Choose your country</option>
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {err("country")}
          </div>
          <fieldset>
            <legend className={label}>Have you bought from China before?</legend>
            <div className="mt-1.5 grid gap-1.5">
              {masterclass.buyerTypes.map((b, i) => (
                <label
                  key={b}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-sm border px-3 py-2 text-sm transition-colors ${
                    form.buyerType === b
                      ? "border-[var(--green-bright)] bg-[var(--green-dark)]/25 text-[var(--text-primary)]"
                      : "border-[var(--border)] bg-[var(--background-elevated)] text-[var(--text-secondary)] hover:border-[var(--green-primary)]"
                  }`}
                >
                  <input
                    id={i === 0 ? "mc-buyerType" : undefined}
                    type="radio"
                    name="buyerType"
                    value={b}
                    checked={form.buyerType === b}
                    onChange={set("buyerType")}
                    className="accent-[var(--green-bright)]"
                  />
                  {b}
                </label>
              ))}
            </div>
            {err("buyerType")}
          </fieldset>
          <div>
            <label htmlFor="mc-sector" className={label}>What do you want to buy? <span className="font-normal text-[var(--text-secondary)]">(optional)</span></label>
            <select id="mc-sector" className={input} value={form.sector} onChange={set("sector")}>
              <option value="">Choose a sector</option>
              {focusSectors2027.map((s) => (
                <option key={s.title} value={s.title}>{s.title}</option>
              ))}
              <option value="Other">Something else</option>
            </select>
          </div>
          <div>
            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              <input id="mc-consent" type="checkbox" checked={form.consent} onChange={set("consent")} className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--green-bright)]" />
              <span>
                Send me emails and WhatsApp messages from MEEI Program about this masterclass and the summit. I can
                unsubscribe at any time.{" "}
                <Link href="/privacy" className="text-[var(--green-bright)] hover:underline">Privacy</Link>
              </span>
            </label>
            {err("consent")}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center justify-center rounded-sm border border-[var(--border)] px-4 text-[var(--text-secondary)] transition-colors hover:border-[var(--green-bright)] hover:text-[var(--text-primary)]"
              aria-label="Back to step 1"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[var(--red-primary)] px-6 py-4 font-heading text-base font-semibold uppercase tracking-widest text-white transition-all hover:bg-[var(--red-hover)] active:scale-[0.99] disabled:opacity-60"
            >
              {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {status === "submitting" ? "Saving your seat…" : "Confirm my seat"}
            </button>
          </div>
        </>
      )}
    </form>
  );
}
