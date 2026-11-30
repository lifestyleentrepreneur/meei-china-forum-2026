import Link from "next/link";
import { ArrowRight, Check, MapPin, CalendarDays } from "lucide-react";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import { edition2026 } from "@/data/site-content";

const VIDEOS = [
  {
    src: edition2026.recapVideo,
    poster: edition2026.recapPoster,
    label: "The day in 28 seconds",
    ariaLabel: "Recap video of the 2026 summit day in Guangzhou, 28 seconds",
  },
  {
    src: edition2026.voicesVideo,
    poster: edition2026.voicesPoster,
    label: "Voices from the room",
    ariaLabel: "Video of delegates and speakers sharing what they took from the 2026 summit, 54 seconds",
  },
];

export default function Recap2026Section() {
  return (
    <section
      id="recap-2026"
      className="relative overflow-hidden pb-6 pt-20 lg:pb-8 lg:pt-28"
      style={{
        background:
          "radial-gradient(ellipse 70% 60% at 85% 40%, rgba(12,90,41,0.28) 0%, rgba(5,8,6,0) 70%), #050806",
      }}
      aria-labelledby="recap-2026-heading"
    >
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Story */}
          <div className="lg:col-span-6">
            <SectionEyebrow className="mb-3">The 2026 Edition</SectionEyebrow>
            <SectionHeading id="recap-2026-heading">
              This Was{" "}
              <span className="text-[var(--green-bright)]">Guangzhou 2026</span>
            </SectionHeading>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--text-secondary)]">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-[var(--green-bright)]" aria-hidden="true" />
                {edition2026.summitDay}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[var(--green-bright)]" aria-hidden="true" />
                {edition2026.venue}, {edition2026.city}
              </span>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] lg:text-lg">
              Entrepreneurs, importers, investors and business leaders from across Africa and
              China came together in Guangzhou for the summit day of the 2026 edition, under the
              theme <em className="not-italic text-[var(--text-primary)]">{edition2026.theme}</em>.
            </p>

            <h3 className="mt-8 font-body text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
              On the summit day
            </h3>
            <ul className="mt-4 space-y-3">
              {edition2026.dayHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text-primary)]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--green-bright)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/register"
                className="group inline-flex items-center gap-2.5 rounded-full px-8 py-4 font-body text-base font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                style={{ background: "linear-gradient(135deg, #078442 0%, #00A85A 100%)" }}
              >
                Be There in April 2027
                <ArrowRight
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <a
                href="#gallery"
                className="font-body text-sm font-medium text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--text-primary)] hover:underline"
              >
                See the photos
              </a>
            </div>
          </div>

          {/* Videos */}
          <div className="lg:col-span-6">
            <div className="mx-auto grid max-w-[560px] grid-cols-2 gap-4 sm:gap-6">
              {VIDEOS.map((video, i) => (
                <figure key={video.src} className={i === 1 ? "mt-10 sm:mt-14" : undefined}>
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                    <video
                      className="aspect-[9/16] w-full object-cover"
                      src={video.src}
                      poster={video.poster}
                      controls
                      playsInline
                      preload="none"
                      aria-label={video.ariaLabel}
                    />
                  </div>
                  <figcaption className="mt-3 text-center font-body text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                    {video.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
