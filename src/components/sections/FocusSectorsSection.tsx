import Link from "next/link";
import { ArrowRight, Sun, Tractor, Factory, Sparkles, CarFront } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { focusSectors2027 } from "@/data/site-content";

// The five focus sectors of the 2027 edition. Same floating card as the old
// opportunities spotlight: it overlaps the dark agenda above and the About
// section below (which slides under it with a negative margin).
const SECTOR_ICONS: Record<string, LucideIcon> = {
  energy: Sun,
  agriculture: Tractor,
  manufacturing: Factory,
  consumer: Sparkles,
  automotive: CarFront,
};

export default function FocusSectorsSection() {
  return (
    <section
      id="sectors"
      className="relative z-10 -mt-[140px] px-5 sm:px-8 lg:px-16 xl:px-20"
      aria-labelledby="sectors-heading"
    >
      <div className="mx-auto max-w-8xl">
        <div
          className="relative overflow-hidden rounded-[28px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
          style={{
            background: "#E8F4EC",
            boxShadow: "0 24px 80px rgba(0,0,0,0.22), 0 4px 24px rgba(0,0,0,0.10)",
          }}
        >
          {/* Decorative radial */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 -top-40 hidden h-[500px] w-[500px] rounded-full opacity-40 lg:block"
            style={{
              background: "radial-gradient(circle at center, #b8dfc2 0%, transparent 68%)",
            }}
          />

          <div className="relative z-10">
            {/* ── Header ── */}
            <div className="mb-8 max-w-[1000px] lg:mb-12">
              <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#2C7A45]">
                Five focus sectors
              </p>
              <h2
                id="sectors-heading"
                className="mb-4 font-body font-bold leading-[1.08] text-[#10231B]"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              >
                The Right Companies in the Room
              </h2>
              <p
                className="max-w-[640px] font-body leading-[1.62] text-[#3D6049]"
                style={{ fontSize: "clamp(0.95rem, 1.1vw, 1.0625rem)" }}
              >
                We invite Chinese companies from these five sectors, and you
                choose yours when you register. The B2B meetings then put you in
                front of the suppliers and partners you came to meet.
              </p>
            </div>

            {/* ── Cards ── */}
            <ol
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
              role="list"
            >
              {focusSectors2027.map((sector, index) => {
                const Icon = SECTOR_ICONS[sector.id] ?? Factory;
                return (
                  <li
                    key={sector.id}
                    className="flex flex-col rounded-[18px] border border-[#C8DECD] bg-white p-6 shadow-[0_8px_24px_rgba(20,50,35,0.06)]"
                  >
                    <div
                      className="mb-5 flex h-[52px] w-[52px] items-center justify-center rounded-2xl"
                      style={{ background: "#EAF6ED" }}
                      aria-hidden="true"
                    >
                      <Icon className="h-6 w-6 text-[#2ca640]" strokeWidth={1.75} />
                    </div>
                    <p className="mb-2 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B8C7A]">
                      Sector {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3
                      className="mb-2.5 font-body font-bold leading-snug text-[#10231B]"
                      style={{ fontSize: "clamp(1.05rem, 1.25vw, 1.2rem)" }}
                    >
                      {sector.title}
                    </h3>
                    <p className="flex-1 font-body text-[14px] leading-[1.6] text-[#4A6358]">
                      {sector.description}
                    </p>
                  </li>
                );
              })}
            </ol>

            {/* ── CTA ── */}
            <div className="mt-10 flex justify-center lg:mt-14">
              <Link
                href="/register"
                className="group inline-flex items-center gap-2.5 rounded-full px-9 py-4 font-body text-base font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2ca640]"
                style={{
                  background: "linear-gradient(135deg, #078442 0%, #00A85A 100%)",
                }}
              >
                Register &amp; Choose Your Sector
                <ArrowRight
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
