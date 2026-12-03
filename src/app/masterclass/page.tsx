import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Quote, ArrowUp, CalendarDays, MapPin, Factory, Handshake, Store } from "lucide-react";
import SessionClock from "@/components/masterclass/SessionClock";
import MasterclassForm from "@/components/masterclass/MasterclassForm";
import { masterclass, formatSession } from "@/data/masterclass";
import { siteConfig, nextSummit, testimonials2026, gallery2026, contactDetails } from "@/data/site-content";

// Free masterclass sign-up page, on the Solutions IA masterclass pattern: one
// job (save a seat), no menu, the form on the first screen, then what you'll
// learn, who it's for, the hosts, proof from 2026 and the summit. Session facts
// live in src/data/masterclass.ts.

const sessionLine = `${formatSession(new Date(masterclass.start), masterclass.timeZone)} (${masterclass.timeZoneLabel})`;

export const metadata: Metadata = {
  title: `Free masterclass: ${masterclass.title} | MEEI Program`,
  description: `A free live masterclass on ${masterclass.platform} for first-time and repeat buyers: the process, what it takes to come to China, what to expect when you arrive and how to get the best out of China. ${sessionLine}.`,
  alternates: { canonical: `${siteConfig.canonicalUrl}/masterclass` },
  openGraph: {
    title: `Free masterclass: ${masterclass.title}`,
    description: `Live on ${masterclass.platform} with Dr. Daniel Deji Ayodele and Farel Honvoh. ${sessionLine}.`,
    url: `${siteConfig.canonicalUrl}/masterclass`,
    images: [{ url: "/images/summit-2026/gallery/08-networking-wechat.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

const quoteIds = ["jelius-nkengateh", "peter-nkwetesing", "lillian-wen"];
const quotes = quoteIds
  .map((id) => testimonials2026.find((t) => t.id === id))
  .filter((t): t is (typeof testimonials2026)[number] => Boolean(t));
const photos = ["10-delegate-certificate.jpg", "06-full-room-panel.jpg", "11-african-delegates.jpg", "12-chinese-delegates.jpg"]
  .map((f) => gallery2026.find((g) => g.src.endsWith(f)))
  .filter((g): g is (typeof gallery2026)[number] => Boolean(g));

const faqs = [
  { q: "Is it really free?", a: "Yes. The masterclass is free. You only need to register so we can send you the joining link." },
  { q: "Where does it happen?", a: `Online, on ${masterclass.platform}. We send the joining link by email and WhatsApp after you register, and again before the session.` },
  { q: "What time is it in my country?", a: `It starts ${sessionLine}: 18:00 in Accra, 20:00 in Johannesburg and Juba, 21:00 in Nairobi and Dar es Salaam. The page shows your own time above.` },
  { q: "I have never bought from China. Is it for me?", a: "Yes. We start from the beginning. Repeat buyers are welcome too: bring your questions." },
  { q: "Do I have to sign up for the summit?", a: "No. The masterclass is free and stands on its own. At the end we present the April 2027 trip for those who want to come with us." },
  { q: "Which language?", a: `${masterclass.language}.` },
];

function CtaButton({ children = "Save my free seat" }: { children?: React.ReactNode }) {
  return (
    <a
      href="#register"
      className="inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--red-primary)] px-7 py-3.5 font-heading text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[var(--red-hover)]"
    >
      {children}
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

export default function MasterclassPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)]">
      <main id="main-content">
        {/* ── Hero: promise, session, form ── */}
        <section className="relative overflow-hidden" aria-label="Free masterclass">
          <Image
            src="/images/hero-guangzhou-skyline.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50 max-md:object-[6%_50%]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            aria-hidden="true"
            style={{ background: "linear-gradient(to bottom, rgba(2,10,6,0.78) 0%, rgba(2,10,6,0.7) 60%, #050806 100%)" }}
          />
          <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-10">
            <div className="lg:col-span-7">
              <Link href="/" className="inline-flex items-center gap-2" aria-label="MEEI Program, China–Africa Summit homepage">
                <Image src="/brand/logo.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
                <span className="font-heading text-sm font-semibold uppercase tracking-wider">{siteConfig.organizer}</span>
              </Link>

              <p className="mt-10 font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[var(--green-bright)]">
                Free live masterclass
              </p>
              <h1 className="mt-3 font-heading text-4xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                Buying from China?{" "}
                <span className="text-[var(--gold)]">Learn how to do it right</span> before you travel
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                For first-time and repeat buyers. Dr. Daniel Deji Ayodele and Farel Honvoh walk you through the
                process, what it takes to come to China, what to expect when you land, and how to get the best
                out of your trip. Bring your questions.
              </p>

              <div className="mt-7 max-w-xl">
                <SessionClock />
              </div>

              <div className="mt-7 flex items-center gap-4">
                <div className="flex shrink-0 -space-x-3">
                  {masterclass.hosts.map((h) => (
                    <Image
                      key={h.name}
                      src={h.image}
                      alt={h.name}
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-full border-2 border-[var(--gold)] bg-[var(--surface)] object-cover object-top"
                    />
                  ))}
                </div>
                <p className="text-sm text-[var(--text-secondary)]">
                  Hosted by <span className="text-[var(--text-primary)]">Dr. Daniel Deji Ayodele</span> and{" "}
                  <span className="text-[var(--text-primary)]">Farel Honvoh</span>, MEEI Program
                </p>
              </div>
            </div>

            <div id="register" className="scroll-mt-6 lg:col-span-5">
              <div className="rounded-sm border border-[var(--gold)]/40 bg-[var(--surface)]/95 p-5 shadow-2xl backdrop-blur sm:p-7">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
                  Free · {masterclass.platform}
                </p>
                <h2 className="mb-5 mt-1 font-heading text-2xl font-bold uppercase tracking-wide">Save your free seat</h2>
                <MasterclassForm />
              </div>
            </div>
          </div>
        </section>

        {/* ── What you'll learn ── */}
        <section className="border-t border-[var(--border)] py-16 lg:py-20" aria-labelledby="learn-heading">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[var(--green-bright)]">What we&apos;ll cover</p>
            <h2 id="learn-heading" className="mt-2 max-w-3xl font-heading text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              Everything you need before your buying trip to China
            </h2>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2">
              {masterclass.topics.map((t, i) => (
                <li key={t.title} className="flex gap-4 rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
                  <span className="font-heading text-4xl font-bold leading-none text-[var(--gold)]">{i + 1}</span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold uppercase tracking-wide">{t.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{t.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-[var(--text-secondary)]">
              <span className="text-[var(--text-primary)]">Plus live Q&amp;A:</span> ask Dr. Daniel and Farel anything about buying in China.
            </p>
          </div>
        </section>

        {/* ── Who it's for ── */}
        <section className="border-t border-[var(--border)] bg-[var(--background-elevated)] py-16 lg:py-20" aria-labelledby="for-heading">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[var(--green-bright)]">Who it&apos;s for</p>
              <h2 id="for-heading" className="mt-2 font-heading text-3xl font-bold uppercase tracking-tight sm:text-4xl">
                Don&apos;t come to China alone. Come organised.
              </h2>
              <ul className="mt-8 space-y-3">
                {masterclass.audience.map((a) => (
                  <li key={a} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--green-bright)]" aria-hidden="true" />
                    <span className="text-[var(--text-secondary)]">{a}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <CtaButton />
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[var(--border)]">
              <Image
                src="/images/summit-2026/gallery/08-networking-wechat.jpg"
                alt="Delegates exchange WeChat contacts during networking at the 2026 summit in Guangzhou"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* ── Hosts ── */}
        <section className="border-t border-[var(--border)] py-16 lg:py-20" aria-labelledby="hosts-heading">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[var(--green-bright)]">Your hosts</p>
            <h2 id="hosts-heading" className="mt-2 font-heading text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              Learn from the team behind the China–Africa Summit
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {masterclass.hosts.map((h) => (
                <div key={h.name} className="flex gap-5 rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
                  <Image
                    src={h.image}
                    alt={h.name}
                    width={112}
                    height={112}
                    className="h-28 w-28 shrink-0 rounded-sm bg-[var(--surface-secondary)] object-cover object-top"
                  />
                  <div>
                    <h3 className="font-heading text-lg font-semibold uppercase tracking-wide">{h.name}</h3>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--gold)]">{h.role}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{h.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Proof from 2026 ── */}
        <section className="border-t border-[var(--border)] bg-[var(--background-elevated)] py-16 lg:py-20" aria-labelledby="proof-heading">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[var(--green-bright)]">Guangzhou, October 2026</p>
            <h2 id="proof-heading" className="mt-2 font-heading text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              What our 2026 delegates said
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {quotes.map((t) => (
                <figure key={t.id} className="flex flex-col rounded-sm border border-[var(--border)] bg-[var(--surface)] p-6">
                  <Quote className="h-6 w-6 text-[var(--gold)]" aria-hidden="true" />
                  <blockquote className="mt-3 flex-1 [font-family:var(--font-lora)] text-lg italic leading-relaxed text-[var(--text-primary)]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-xs text-[var(--text-secondary)]">{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {photos.map((p) => (
                <div key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[var(--border)]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── The summit (what the masterclass leads to) ── */}
        <section className="border-t border-[var(--border)] py-16 lg:py-20" aria-labelledby="summit-heading">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-sm border border-[var(--gold)]/40 bg-gradient-to-br from-[var(--green-dark)]/40 to-[var(--surface)] p-6 sm:p-10">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold)]">Ready to go?</p>
              <h2 id="summit-heading" className="mt-2 max-w-3xl font-heading text-3xl font-bold uppercase tracking-tight sm:text-4xl">
                Come with us to Guangzhou in April 2027
              </h2>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                At the end of the masterclass we present the {nextSummit.eventName}: a week organised for African
                buyers and business owners, with our team and Chinese partners at your side.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { icon: CalendarDays, text: nextSummit.dates },
                  { icon: Store, text: "Canton Fair day with our Chinese partners" },
                  { icon: Handshake, text: "B2B meetings in your sector" },
                  { icon: Factory, text: "Factory visits" },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]" aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <MapPin className="h-4 w-4 text-[var(--green-bright)]" aria-hidden="true" />
                {nextSummit.venue}, Guangzhou ·{" "}
                <Link href="/" className="font-semibold text-[var(--green-bright)] hover:underline">
                  See the summit
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="border-t border-[var(--border)] bg-[var(--background-elevated)] py-16 lg:py-20" aria-labelledby="faq-heading">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 id="faq-heading" className="font-heading text-3xl font-bold uppercase tracking-tight sm:text-4xl">Questions</h2>
            <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {faqs.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {f.q}
                    <span className="text-[var(--gold)] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-10 text-center">
              <p className="mb-4 font-heading text-lg uppercase tracking-wide">{sessionLine}</p>
              <CtaButton />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-8 text-center text-xs text-[var(--text-secondary)]">
        <p>
          {siteConfig.organizer} · <a href={`mailto:${contactDetails.email}`} className="hover:text-[var(--green-bright)]">{contactDetails.email}</a> ·{" "}
          <Link href="/privacy" className="hover:text-[var(--green-bright)]">Privacy</Link>
        </p>
      </footer>
    </div>
  );
}
