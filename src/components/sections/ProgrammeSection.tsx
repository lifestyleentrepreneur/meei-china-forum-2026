import Link from "next/link";
import { MapPin, ArrowRight, CalendarDays } from "lucide-react";
import { nextSummit, programme2027 } from "@/data/site-content";

// The 2027 week, day by day, as agreed on 21 November 2026. Detailed timings
// are announced later, so each day shows only what happens.
export default function ProgrammeSection() {
  return (
    <section
      id="agenda"
      className="relative bg-[#050806]"
      aria-labelledby="programme-heading"
    >
      <div className="mx-auto max-w-8xl px-4 pt-20 pb-40 sm:px-6 lg:pt-28 lg:pb-44 lg:px-8 xl:px-12">

        {/* ── Two-column grid ── */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16 xl:gap-20">

          {/* ── LEFT: header + agenda card ── */}
          <div className="lg:col-span-3">

            {/* ── Header block ── */}
            <div className="mb-9">
              <h2
                id="programme-heading"
                className="mb-5 font-body font-semibold leading-[1.05] text-[#F4F4EF]"
                style={{
                  fontSize: "clamp(3rem, 5vw, 4.25rem)",
                  letterSpacing: "-0.03em",
                }}
              >
                Summit{" "}
                <span style={{ color: "var(--green-bright)" }}>Agenda</span>
              </h2>

              <p className="max-w-[640px] font-body leading-[1.55] text-[#9DA89F] lg:text-[17px]">
                Five nights in Guangzhou, timed with the opening of the Canton
                Fair. Meet suppliers at the fair, meet partners at the summit,
                and see production on the factory floor.
              </p>
            </div>

            {/* ── Agenda card ── */}
            <div
              className="overflow-hidden rounded-[20px]"
              style={{
                background: "rgba(12,17,20,0.82)",
                border: "1px solid rgba(255,255,255,0.09)",
                boxShadow: "0 18px 45px rgba(0,0,0,0.18)",
              }}
            >
              {/* Dates + status */}
              <div
                className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b px-6 py-5 lg:px-8"
                style={{ borderColor: "rgba(255,255,255,0.08)" }}
              >
                <span className="flex items-center gap-2 font-body text-[15px] font-bold text-[#F4F4EF]">
                  <CalendarDays className="h-4 w-4 text-[var(--green-bright)]" aria-hidden="true" />
                  {nextSummit.dates}
                </span>
                <span className="rounded-full border border-white/15 px-2.5 py-0.5 font-body text-[11px] font-bold uppercase tracking-[0.14em] text-[#9DA89F]">
                  Detailed timings to be announced
                </span>
              </div>

              {/* Days */}
              <ol className="divide-y divide-white/[0.07]" role="list">
                {programme2027.map((day) => (
                  <li
                    key={day.id}
                    className="flex gap-5 px-6 py-5 lg:gap-6 lg:px-8"
                    style={
                      day.flagship
                        ? { background: "linear-gradient(90deg, rgba(210,167,79,0.12) 0%, rgba(210,167,79,0) 85%)" }
                        : undefined
                    }
                  >
                    {/* Date badge */}
                    <div
                      className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border"
                      style={{
                        borderColor: day.flagship ? "rgba(210,167,79,0.55)" : "rgba(255,255,255,0.12)",
                        background: day.flagship ? "rgba(210,167,79,0.10)" : "rgba(255,255,255,0.03)",
                      }}
                    >
                      <span
                        className="font-heading text-xl font-bold leading-none"
                        style={{ color: day.flagship ? "var(--gold)" : "#F4F4EF" }}
                      >
                        {day.date}
                      </span>
                      <span className="mt-1 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9DA89F]">
                        Apr
                      </span>
                    </div>

                    {/* Day content */}
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9DA89F]">
                          {day.weekday}
                        </span>
                        {day.flagship && (
                          <span className="rounded-full bg-[var(--gold)] px-2 py-0.5 font-body text-[11px] font-bold uppercase tracking-[0.14em] text-[#1C2E20]">
                            Summit day
                          </span>
                        )}
                      </div>
                      <h3 className="mb-1 font-body text-[17px] font-bold leading-snug text-[#F4F4EF]">
                        {day.title}
                      </h3>
                      <p className="font-body text-[14.5px] leading-relaxed text-[#B4BEB6]">
                        {day.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6">
              <Link
                href="/register"
                className="group inline-flex items-center gap-2.5 rounded-full border px-6 py-3 font-body text-sm font-semibold text-[#F4F4EF] transition-all duration-200 hover:bg-white/5 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-bright)]"
                style={{ borderColor: "rgba(53,194,74,0.32)" }}
              >
                Register Now
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* ── RIGHT: venue panel ── */}
          <div
            className="rounded-2xl p-8 lg:col-span-2 lg:self-start lg:p-10"
            style={{
              background: "#F7F3EC",
              border: "1px solid rgba(28,46,32,0.10)",
            }}
          >
            <p className="mb-3 font-body text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--green-primary)]">
              Venue
            </p>

            <p className="mb-2 font-body text-xl font-bold" style={{ color: "#1C2E20" }}>
              {nextSummit.venue}
            </p>
            <p
              className="mb-5 flex items-start gap-1.5 text-[13px] leading-relaxed"
              style={{ color: "#4A5E4F" }}
            >
              <MapPin
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                style={{ color: "var(--green-primary)" }}
                aria-hidden="true"
              />
              {nextSummit.venueAddress}
            </p>
            <p className="font-body text-sm leading-relaxed" style={{ color: "#4A5E4F" }}>
              The summit returns to the hotel that hosted the 2026 edition. The
              welcome party, the summit day and the award night all take place
              here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
