import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Mail } from "lucide-react";
import { nextSummit, contactDetails, paymentConfig } from "@/data/site-content";

// Where the Stripe payment links send delegates after a card payment
// (…/register/confirmed?room=double&session_id=…). The team matches the
// payment to the Airtable registration in Stripe (client_reference_id).
export const metadata: Metadata = {
  title: `Payment received | ${nextSummit.metaTitle}`,
  robots: { index: false, follow: false },
};

export default async function RegistrationPaidPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  // The In-China Pass link adds ?room=china: no hotel, no visa letter.
  const isChinaPass = (await searchParams).room === "china";
  const waMessage = `Hello MEEI Program, I've just paid my ${
    isChinaPass ? "In-China Pass" : "delegate pass"
  } for the China–Africa Business & Investment Summit 2027.`;

  return (
    <main
      id="main-content"
      className="flex min-h-screen items-center justify-center bg-[var(--background)] px-4 py-16"
    >
      <div
        className="w-full max-w-xl rounded-sm border border-[var(--green-primary)] bg-[var(--green-dark)]/20 p-8 text-center sm:p-10"
        role="status"
      >
        <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-[var(--green-bright)]" aria-hidden="true" />
        <p className="mb-2 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[var(--green-bright)]">
          {nextSummit.eventName}
        </p>
        <h1 className="font-heading text-2xl font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-3xl">
          Payment received, thank you
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          {isChinaPass
            ? "Your In-China Pass for the Summit Day (Friday 16 April) and the Award Night (Sunday 18 April) in Guangzhou is confirmed. Stripe has emailed you a receipt, and the MEEI Program team will email you the next steps."
            : `Your place for ${nextSummit.dates} in Guangzhou is confirmed. Stripe has emailed you a receipt, and the MEEI Program team will email you the next steps, including your invitation letter for the visa.`}
        </p>

        <div className="mt-6 border-t border-[var(--border)] pt-5">
          <p className="mb-3 text-sm text-[var(--text-secondary)]">Questions? We&apos;re here to help:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {paymentConfig.whatsapp.map((w) => (
              <a
                key={w.number}
                href={`https://wa.me/${w.number}?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {w.display}
              </a>
            ))}
            <a
              href={`mailto:${contactDetails.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--green-bright)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {contactDetails.email}
            </a>
          </div>
        </div>

        <Link href="/" className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--green-bright)] hover:underline">
          ← Return to homepage
        </Link>
      </div>
    </main>
  );
}
