"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import CountdownTimer from "@/components/ui/CountdownTimer";
import { nextSummit, focusSectors2027 } from "@/data/site-content";

// Hero background: an AI-generated Guangzhou skyline at dusk (Nano Banana Pro,
// 2026-11-30), under a light emerald-black veil so the white text reads.
const TONE = {
  china: "#EF5340",
  africa: "#4CC85A",
  accent: "#D2A74F",
};

export default function HeroSection() {
  // "14–19 April 2027" → days: "14–19", month: "April", year: "2027"
  const [dateDays, dateMonth = "", dateYear = ""] = nextSummit.dates.split(" ");

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#020705]"
      aria-label="China–Africa Business & Investment Summit 2027, hero"
    >
      {/* ── Full-bleed background: Guangzhou skyline. Phones see a narrow
           slice, so it shifts left to keep the Canton Tower in view. ── */}
      <Image
        src="/images/hero-guangzhou-skyline.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center max-md:object-[6%_50%]"
        aria-hidden="true"
      />

      {/* ── Veil: keeps the white text readable on the photo ── */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to bottom, rgba(2,10,6,0.55) 0%, rgba(2,10,6,0.42) 40%, rgba(2,10,6,0.55) 75%, rgba(2,10,6,0.3) 90%, rgba(2,10,6,0) 100%)",
        }}
      />

      {/* ── Bottom fade into the dark Summit Agenda section ── */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%]"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to bottom, rgba(5,8,6,0) 0%, rgba(5,8,6,0.55) 55%, #050806 100%)",
        }}
      />

      {/* ── All content: centered, ~2/3 width ── */}
      <div className="relative z-10 flex min-h-screen items-center justify-center">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-28 text-center lg:w-2/3">

            {/* Banner title */}
            <h1
              className="mb-12 uppercase"
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              <span
                className="mb-5 block font-bold leading-[0.92] tracking-[0.02em]"
                style={{ fontSize: "clamp(3.2rem, 9vw, 8rem)" }}
              >
                <span style={{ color: TONE.china }}>China</span>
                <span className="text-white">&nbsp;–&nbsp;</span>
                <span style={{ color: TONE.africa }}>Africa</span>
              </span>
              <span
                className="block font-semibold tracking-[0.06em] text-white"
                style={{ fontSize: "clamp(1.5rem, 3.6vw, 3.2rem)" }}
              >
                Business &amp; Investment Summit
              </span>
            </h1>

            {/* Calendar + Venue on a white card */}
            <div className="mb-14 w-full max-w-3xl">
              <div className="mx-auto flex flex-col items-center gap-5 rounded-full bg-white px-9 py-5 shadow-2xl sm:flex-row sm:items-center sm:justify-center sm:gap-8">
                {/* Date */}
                <div className="flex items-center gap-3">
                  <div className="relative flex h-12 w-12 shrink-0 flex-col overflow-hidden rounded-lg border border-neutral-200">
                    <div className="h-3 w-full" style={{ background: "#AE301E" }} />
                    <div className="flex flex-1 items-center justify-center bg-white">
                      <Calendar className="h-5 w-5 text-neutral-800" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="whitespace-nowrap font-bold leading-none text-neutral-900"
                      style={{ fontFamily: "var(--font-oswald)", fontSize: "clamp(1.9rem, 3vw, 2.7rem)" }}
                    >
                      {dateDays}
                    </span>
                    <span
                      className="flex flex-col text-left uppercase leading-tight"
                      style={{ fontFamily: "var(--font-oswald)" }}
                    >
                      <span className="font-semibold tracking-[0.08em] text-neutral-800" style={{ fontSize: "0.95rem" }}>
                        {dateMonth}
                      </span>
                      <span className="tracking-[0.14em] text-neutral-500" style={{ fontSize: "0.85rem" }}>
                        {dateYear}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div
                  className="hidden h-12 w-px shrink-0 sm:block"
                  style={{ background: "rgba(0,0,0,0.12)" }}
                  aria-hidden="true"
                />

                {/* Venue */}
                <div className="flex items-center gap-3 text-left">
                  <MapPin
                    className="h-6 w-6 shrink-0"
                    style={{ color: "#AE301E" }}
                    aria-hidden="true"
                  />
                  <div className="leading-snug">
                    <p className="font-semibold text-neutral-900" style={{ fontSize: "0.98rem" }}>
                      {nextSummit.venue}
                    </p>
                    <p className="font-body text-neutral-500" style={{ fontSize: "0.82rem" }}>
                      {nextSummit.city}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Positioning: what the 2027 summit offers, and the five sectors */}
            <div className="mb-12 max-w-4xl">
              <p
                className="mb-5 font-semibold uppercase tracking-[0.08em]"
                style={{ fontFamily: "var(--font-oswald)", fontSize: "clamp(1.15rem, 2.2vw, 1.6rem)" }}
              >
                <span style={{ color: TONE.accent }}>Business &amp; investment opportunities</span>
                <span className="text-white"> in five sectors</span>
              </p>
              <ul className="flex flex-wrap justify-center gap-2" role="list" aria-label="Focus sectors">
                {focusSectors2027.map((sector) => (
                  <li
                    key={sector.id}
                    className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-body text-xs font-semibold text-white backdrop-blur-sm sm:text-[13px]"
                  >
                    {sector.shortTitle}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── CTA ── */}
            <div className="flex flex-col items-center gap-4">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2.5 rounded-full px-10 py-5 text-lg font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                style={{
                  background:
                    "linear-gradient(135deg, #078442 0%, #00A85A 100%)",
                  boxShadow: "0 10px 40px rgba(7,132,66,0.45)",
                }}
              >
                Register Now
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <p className="font-body text-xs font-medium text-white/70">
                5 nights at the hotel included · Living in China?{" "}
                <Link href="/register?delegate=local" className="underline underline-offset-2 hover:text-white">
                  Register as a local delegate
                </Link>
              </p>
            </div>

            {/* ── Countdown ── */}
            <div className="mt-10">
              <CountdownTimer variant="dark" />
            </div>

        </div>
      </div>

    </section>
  );
}
