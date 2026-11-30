import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import { speakers2026 } from "@/data/site-content";

// Shows who spoke at the 2026 edition. The 2027 lineup is not announced yet,
// so nothing here presents these speakers as confirmed for 2027.
export default function SpeakersSection() {
  return (
    <section id="speakers" className="py-20 lg:py-28" aria-labelledby="speakers-heading">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="mb-12 max-w-3xl">
          <SectionEyebrow className="mb-3">2026 Speakers</SectionEyebrow>
          <SectionHeading id="speakers-heading">
            Who Took the Stage{" "}
            <span className="text-[var(--green-bright)]">in Guangzhou</span>
          </SectionHeading>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Business leaders, financiers and practitioners who shared what works between Africa
            and China. The 2027 lineup will be announced soon.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {speakers2026.map((speaker) => (
            <article
              key={speaker.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
            >
              <div
                className="relative aspect-[4/5] w-full"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 70% at 50% 35%, #1c6b3a 0%, #0c3a1f 55%, #07170d 100%)",
                }}
              >
                <Image
                  src={speaker.image}
                  alt={`Portrait of ${speaker.name}`}
                  fill
                  className="object-contain object-bottom"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--gold)] sm:text-[11px]">
                  {speaker.session}
                </p>
                <h3 className="mt-2 font-heading text-base font-semibold uppercase leading-tight tracking-wide text-[var(--text-primary)] sm:text-lg">
                  {speaker.name}
                </h3>
                <div className="mt-1.5 space-y-0.5">
                  {speaker.titles.map((title) => (
                    <p key={title} className="text-xs leading-snug text-[var(--text-secondary)] sm:text-[13px]">
                      {title}
                    </p>
                  ))}
                </div>
                <p className="mt-3 border-t border-white/10 pt-3 text-xs italic leading-snug text-[var(--green-bright)] sm:text-[13px]">
                  {speaker.topic}
                </p>
              </div>
            </article>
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
