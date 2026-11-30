import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials2026 } from "@/data/site-content";

export default function TestimonialsSection() {
  return (
    <section
      id="voices"
      className="py-20 lg:py-28"
      style={{ background: "#0a1a10" }}
      aria-labelledby="voices-heading"
    >
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="mb-12 max-w-3xl">
          <SectionEyebrow className="mb-3">Voices from the Room</SectionEyebrow>
          <SectionHeading id="voices-heading">
            What They{" "}
            <span className="text-[var(--green-bright)]">Took Home</span>
          </SectionHeading>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Delegates and speakers in their own words, recorded at the 2026 summit in Guangzhou.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {testimonials2026.map((t) => (
            <figure
              key={t.id}
              className="flex flex-col rounded-2xl border border-white/10 bg-[#0d2114] p-7"
            >
              <Quote className="h-7 w-7 text-[var(--gold)]" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-[17px] leading-relaxed text-[var(--text-primary)]">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p className="font-heading text-base font-semibold uppercase tracking-wide text-[var(--text-primary)]">
                  {t.name}
                </p>
                <p className="mt-0.5 text-sm text-[var(--green-bright)]">{t.role}</p>
                {t.context && (
                  <p className="mt-1 text-xs italic text-[var(--text-secondary)]">{t.context}</p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/register"
            className="group inline-flex items-center gap-2.5 rounded-full px-9 py-4 font-body text-base font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            style={{ background: "linear-gradient(135deg, #078442 0%, #00A85A 100%)" }}
          >
            Register for 2027
            <ArrowRight
              className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
