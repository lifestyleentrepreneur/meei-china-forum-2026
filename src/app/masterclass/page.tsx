import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Quote, ArrowUp, CalendarDays, Factory, Handshake, Store, Route, Plane, MapPinned, Trophy, MessageCircleQuestion } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SessionClock from "@/components/masterclass/SessionClock";
import MasterclassForm from "@/components/masterclass/MasterclassForm";
import { masterclass, formatSession } from "@/data/masterclass";
import { siteConfig, nextSummit, testimonials2026, gallery2026, contactDetails } from "@/data/site-content";

// Free masterclass sign-up page, on the Solutions IA masterclass pattern: one
// job (save a seat), no menu, the form on the first screen, then the four steps,
// who it's for, the hosts, proof from 2026 and the summit. Kept short on
// purpose (Farel, 4 December 2026). Session facts live in src/data/masterclass.ts.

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

const quoteIds = ["jelius-nkengateh", "peter-nkwetesing", "fotabong-ajong"];
const quotes = quoteIds
  .map((id) => testimonials2026.find((t) => t.id === id))
  .filter((t): t is (typeof testimonials2026)[number] => Boolean(t));
const photos = ["10-delegate-certificate.jpg", "06-full-room-panel.jpg", "11-african-delegates.jpg", "12-chinese-delegates.jpg"]
  .map((f) => gallery2026.find((g) => g.src.endsWith(f)))
  .filter((g): g is (typeof gallery2026)[number] => Boolean(g));

const TOPIC_ICONS: Record<string, LucideIcon> = {
  process: Route,
  prepare: Plane,
  arrive: MapPinned,
  deal: Trophy,
};

const faqs = [
  { q: "Is it really free?", a: "Yes. Register so we can send you the joining link." },
  { q: "Where does it happen?", a: `Online, on ${masterclass.platform}. The joining link comes by email and WhatsApp before the session.` },
  { q: "What time is it in my country?", a: `${sessionLine}: 18:00 in Accra, 20:00 in Johannesburg and Juba, 21:00 in Nairobi and Dar es Salaam.` },
  { q: "I have never bought from China. Is it for me?", a: "Yes. We start from the beginning. Repeat buyers are welcome too." },
  { q: "Which language?", a: `${masterclass.language}.` },
];

const eyebrow = "font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[var(--green-bright)]";
const h2 = "mt-2 font-heading text-[1.7rem] font-bold uppercase leading-tight tracking-tight sm:text-4xl";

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
        {/* ── Hero: pill, headline, session, form ── */}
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
            style={{ background: "linear-gradient(to bottom, rgba(2,10,6,0.8) 0%, rgba(2,10,6,0.72) 60%, #050806 100%)" }}
          />
          <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pb-12 pt-6 text-center sm:px-6 lg:pb-20 lg:pt-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/60 bg-[var(--gold)]/15 px-4 py-1.5 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--red-hover)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--red-hover)]" />
              </span>
              Free live masterclass
            </span>

            <h1 className="mt-5 font-heading text-4xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Buy from China <span className="text-[var(--gold)]">the right way</span>
            </h1>

            <div className="mt-6 grid w-full max-w-4xl items-start gap-5 text-left lg:grid-cols-2">
              <div className="flex flex-col gap-4">
                <SessionClock center />
                <div className="flex items-center justify-center gap-3">
                  <div className="flex shrink-0 -space-x-3">
                    {masterclass.hosts.map((h) => (
                      <Image
                        key={h.name}
                        src={h.image}
                        alt={h.name}
                        width={44}
                        height={44}
                        className="h-11 w-11 rounded-full border-2 border-[var(--gold)] bg-[var(--surface)] object-cover object-top"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">
                    With <span className="text-[var(--text-primary)]">Dr. Daniel</span> and{" "}
                    <span className="text-[var(--text-primary)]">Farel</span>
                  </p>
                </div>
              </div>

              <div id="register" className="scroll-mt-6 rounded-sm border border-[var(--gold)]/40 bg-[var(--surface)]/95 p-5 shadow-2xl backdrop-blur sm:p-6">
                <MasterclassForm />
              </div>
            </div>
          </div>
        </section>

        {/* ── What it takes: the four steps as a journey ── */}
        <section className="border-t border-[var(--border)] py-12 sm:py-16 lg:py-20" aria-labelledby="learn-heading">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
            <p className={eyebrow}>What it takes</p>
            <h2 id="learn-heading" className={`${h2} mx-auto max-w-3xl`}>
              Everything you need before your buying trip to China
            </h2>
            <ol className="relative mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-12 lg:grid-cols-4 lg:gap-6">
              {/* The line that joins the steps on large screens */}
              <span
                className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-gradient-to-r from-[var(--gold)]/20 via-[var(--gold)] to-[var(--gold)]/20 lg:block"
                aria-hidden="true"
              />
              {masterclass.topics.map((t, i) => {
                const Icon = TOPIC_ICONS[t.icon] ?? Route;
                return (
                  <li key={t.title} className="relative flex flex-col items-center">
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-[var(--gold)] bg-[var(--background)] sm:h-16 sm:w-16">
                      <Icon className="h-6 w-6 text-[var(--gold)] sm:h-7 sm:w-7" strokeWidth={1.75} aria-hidden="true" />
                      <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--green-primary)] font-heading text-xs font-bold text-white">
                        {i + 1}
                      </span>
                    </span>
                    <h3 className="mt-3 font-heading text-base font-semibold uppercase leading-tight tracking-wide sm:mt-4 sm:text-lg">{t.title}</h3>
                    <p className="mt-1 max-w-[16rem] text-[13px] leading-snug text-[var(--text-secondary)] sm:text-sm sm:leading-relaxed">{t.body}</p>
                  </li>
                );
              })}
            </ol>
            <p className="mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--text-secondary)]">
              <MessageCircleQuestion className="h-4 w-4 text-[var(--green-bright)]" aria-hidden="true" />
              Plus live Q&amp;A: bring your questions
            </p>
          </div>
        </section>

        {/* ── Who it's for ── */}
        <section className="border-t border-[var(--border)] bg-[var(--background-elevated)] py-12 sm:py-16 lg:py-20" aria-labelledby="for-heading">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <p className={eyebrow}>Who it&apos;s for</p>
              <h2 id="for-heading" className={h2}>
                Don&apos;t come to China alone. <span className="text-[var(--gold)]">Come organised.</span>
              </h2>
              <ul className="mt-7 space-y-3">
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
        <section className="border-t border-[var(--border)] py-12 sm:py-16 lg:py-20" aria-labelledby="hosts-heading">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
            <p className={eyebrow}>Your hosts</p>
            <h2 id="hosts-heading" className={h2}>
              Learn from the people who bring <span className="text-[var(--gold)]">Africa to Guangzhou</span>
            </h2>
            <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6">
              {masterclass.hosts.map((h) => (
                <div key={h.name} className="flex items-center gap-4 rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4 text-left sm:flex-col sm:gap-0 sm:p-6 sm:text-center">
                  <Image
                    src={h.image}
                    alt={h.name}
                    width={120}
                    height={120}
                    className="h-20 w-20 shrink-0 rounded-full border-2 border-[var(--gold)] bg-[var(--surface-secondary)] object-cover object-top sm:h-28 sm:w-28"
                  />
                  <div className="min-w-0">
                  <h3 className="font-heading text-base font-semibold uppercase leading-tight tracking-wide sm:mt-4 sm:text-lg">{h.name}</h3>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase leading-snug tracking-wide text-[var(--gold)] sm:text-xs">{h.role}</p>
                  <p className="mt-1.5 text-[13px] leading-snug text-[var(--text-secondary)] sm:mt-2 sm:text-sm sm:leading-relaxed">{h.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Proof from 2026 ── */}
        <section className="border-t border-[var(--border)] bg-[var(--background-elevated)] py-12 sm:py-16 lg:py-20" aria-labelledby="proof-heading">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <p className={eyebrow}>Guangzhou, October 2026</p>
              <h2 id="proof-heading" className={h2}>
                They came with us. <span className="text-[var(--gold)]">Here&apos;s what they said.</span>
              </h2>
            </div>
            <div className="-mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mt-10 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
              {quotes.map((t) => (
                <figure key={t.id} className="flex w-[82%] shrink-0 snap-center flex-col rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 sm:w-[60%] md:w-auto md:p-6">
                  <Quote className="h-6 w-6 text-[var(--gold)]" aria-hidden="true" />
                  <blockquote className="mt-3 flex-1 [font-family:var(--font-lora)] text-base italic sm:text-lg leading-relaxed text-[var(--text-primary)]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-xs text-[var(--text-secondary)]">{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
              {photos.map((p) => (
                <div key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[var(--border)]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── The summit (what the masterclass leads to) ── */}
        <section className="border-t border-[var(--border)] py-12 sm:py-16 lg:py-20" aria-labelledby="summit-heading">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-sm border border-[var(--gold)]/40 bg-gradient-to-br from-[var(--green-dark)]/40 to-[var(--surface)] p-5 text-center sm:p-10">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold)]">Then come with us</p>
              <h2 id="summit-heading" className={`${h2} mx-auto max-w-3xl`}>
                Guangzhou, April 2027
              </h2>
              <ul className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-x-3 gap-y-3 lg:grid-cols-4">
                {[
                  { icon: CalendarDays, text: nextSummit.dates },
                  { icon: Store, text: "Canton Fair day" },
                  { icon: Handshake, text: "B2B meetings in your sector" },
                  { icon: Factory, text: "Factory visits" },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex flex-col items-center justify-center gap-1.5 text-[13px] leading-snug text-[var(--text-primary)] sm:flex-row sm:gap-2.5 sm:text-sm">
                    <Icon className="h-4 w-4 shrink-0 text-[var(--gold)]" aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>
              <Link href="/" className="mt-6 inline-block text-sm font-semibold text-[var(--green-bright)] hover:underline">
                See the summit →
              </Link>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="border-t border-[var(--border)] bg-[var(--background-elevated)] py-12 sm:py-16 lg:py-20" aria-labelledby="faq-heading">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 id="faq-heading" className="text-center font-heading text-[1.7rem] font-bold uppercase tracking-tight sm:text-4xl">Questions</h2>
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
              <p className="mb-4 font-heading text-base uppercase tracking-wide sm:text-lg">{sessionLine}</p>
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
