import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, MapPin, Building2, ArrowLeft, Mail, Phone, Check, X, ArrowRight } from "lucide-react";
import RegistrationForm from "@/components/registration/RegistrationForm";
import {
  siteConfig,
  nextSummit,
  contactDetails,
  chinaPass2027,
  chinaPassIncludes2027,
  chinaPassExcludes2027,
} from "@/data/site-content";

// The $200 In-China Pass (set 3 December 2026) for people who already live in
// China: Summit Day with B2B (Fri 16 April) and the Award Night (Sun 18 April),
// no hotel. Records go to the 2027 registrations table; card payments to the
// In-China Pass Stripe link. The 2026 no-payment page stays at /register/in-china.
export const metadata: Metadata = {
  title: `In-China Pass, $200 | ${nextSummit.metaTitle}`,
  description: `Live in China? Join the ${nextSummit.eventName} in Guangzhou for $200: Summit Day with B2B meetings by sector (Friday 16 April 2027) and the Closing Ceremony & Award Night (Sunday 18 April 2027).`,
};

export default function ChinaPassPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Header bar */}
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-8xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8 xl:px-12">
          <Link
            href="/"
            aria-label={`${siteConfig.organizer}, return to homepage`}
            className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--green-bright)] focus-visible:rounded"
          >
            {siteConfig.organizer}
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--green-bright)] focus-visible:rounded"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </header>

      <main id="main-content">
        {/* Page header */}
        <div className="border-b border-[var(--border)] bg-[var(--surface)] py-12">
          <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 xl:px-12">
            <p className="mb-3 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[var(--green-bright)]">
              MEEI Program · For people living in China
            </p>
            <h1 className="font-heading text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-4xl">
              In-China Pass · {chinaPass2027.priceDisplay}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
              Already living in China? Join the {nextSummit.eventName}{" "}for the Summit Day with B2B
              meetings in your sector and the Closing Ceremony &amp; Award Night.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-[var(--text-secondary)]">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-[var(--green-primary)]" aria-hidden="true" />
                Fri 16 &amp; Sun 18 April 2027
              </span>
              <span className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-[var(--green-primary)]" aria-hidden="true" />
                {nextSummit.venue}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--green-primary)]" aria-hidden="true" />
                Guangzhou, Guangdong, China
              </span>
            </div>
          </div>
        </div>

        {/* Main content grid */}
        <div className="mx-auto max-w-8xl px-4 py-12 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Form, left 8 columns */}
            <div className="lg:col-span-8">
              <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
                <h2 className="mb-6 font-heading text-lg font-semibold uppercase tracking-wide text-[var(--text-primary)]">
                  Registration Form
                </h2>
                <RegistrationForm variant="china-pass" />
              </div>
            </div>

            {/* Right sidebar, 4 columns */}
            <aside className="flex flex-col gap-6 lg:col-span-4">
              {/* Pass summary */}
              <div className="rounded-sm border border-[var(--green-primary)] bg-[var(--surface)] p-5">
                <div className="mb-3 flex items-baseline justify-between gap-3">
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                    {chinaPass2027.name}
                  </h3>
                  <span className="font-heading text-2xl font-bold text-[var(--text-primary)]">
                    {chinaPass2027.priceDisplay}
                    <span className="ml-1 align-middle font-body text-xs font-semibold text-[var(--green-bright)]">USD</span>
                  </span>
                </div>
                <p className="mb-4 text-[11px] text-[var(--text-secondary)]">{chinaPass2027.roomNote}.</p>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[var(--green-bright)]">
                  What&apos;s included
                </p>
                <ul className="mb-4 flex flex-col gap-1.5">
                  {chinaPassIncludes2027.map((f) => (
                    <li key={f} className="flex items-start gap-1.5">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-[var(--green-bright)]" aria-hidden="true" />
                      <span className="text-[11px] leading-relaxed text-[var(--text-secondary)]">{f}</span>
                    </li>
                  ))}
                </ul>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[var(--gold)]">
                  Not included
                </p>
                <ul className="flex flex-col gap-1.5">
                  {chinaPassExcludes2027.map((f) => (
                    <li key={f} className="flex items-start gap-1.5">
                      <X className="mt-0.5 h-3 w-3 shrink-0 text-[var(--gold)]" aria-hidden="true" />
                      <span className="text-[11px] leading-relaxed text-[var(--text-secondary)]">{f}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-[var(--border)] pt-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  Paid in full before the event, by card or bank transfer. Your place is confirmed once payment is complete.
                </p>
              </div>

              {/* Full week instead */}
              <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
                <h3 className="mb-2 font-heading text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                  Want the full week?
                </h3>
                <p className="mb-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  The Delegate Pass adds 5 nights at the hotel, the welcome party, the Canton Fair day and the factory visits.
                </p>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--green-bright)] hover:underline"
                >
                  See the Delegate Pass, from $1,500
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              {/* Contact fallback */}
              <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
                <h3 className="mb-3 font-heading text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                  Need Help?
                </h3>
                <p className="mb-4 text-xs text-[var(--text-secondary)]">
                  For registration assistance, please contact the MEEI Program team directly.
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-[var(--green-bright)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--green-bright)] focus-visible:rounded"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--green-primary)]" aria-hidden="true" />
                    {contactDetails.email}
                  </a>
                  {contactDetails.phones.map((phone) => (
                    <a
                      key={phone.number}
                      href={`tel:${phone.number}`}
                      className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-[var(--green-bright)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--green-bright)] focus-visible:rounded"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--green-primary)]" aria-hidden="true" />
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              {/* Privacy note */}
              <div className="rounded-sm border border-[var(--border)] bg-[var(--background-elevated)] p-4">
                <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  Information submitted through this form is used by MEEI Program solely for summit registration and communication purposes. See our{" "}
                  <Link href="/privacy" className="text-[var(--green-bright)] hover:underline">
                    Privacy Policy
                  </Link>{" "}
                  for details.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
