import Link from "next/link";
import { ArrowRight, ClipboardCheck, Mail, Factory, FileText, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import { delegateTypes2027, registrationRules2027 } from "@/data/site-content";

// The two ways to register for 2027 and what each includes. No prices since
// 4 December 2026 (Dr. Daniel's call): the team emails the price after
// registration. How registration works comes from registrationRules2027.
const RULE_ICONS: Record<string, LucideIcon> = {
  room: ClipboardCheck,
  online: Mail,
  sector: Factory,
  visa: FileText,
};

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="py-20 lg:py-28"
      style={{ background: "#050806" }}
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center lg:mb-14">
          <SectionEyebrow className="mb-3">Registration is open</SectionEyebrow>
          <SectionHeading id="pricing-heading">
            Join us in{" "}
            <span className="text-[var(--green-bright)]">Guangzhou</span>
          </SectionHeading>
          <p className="mx-auto mt-4 max-w-xl font-body text-sm leading-relaxed text-[#B4BEB6] sm:text-base">
            Travelling to China, or already living there? Register, and we email you your pass details.
          </p>
        </div>

        {/* ── The two ways to register (no prices since 4 December 2026) ── */}
        <ul className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2" role="list">
          {delegateTypes2027.map((type) => {
            const accent = type.id === "international" ? "#47C34F" : "#D2A74F";
            return (
              <li
                key={type.id}
                className="flex flex-col rounded-3xl border px-5 py-7 sm:px-9 sm:py-8"
                style={{ borderColor: `${accent}73`, background: "rgba(12,17,20,0.82)" }}
              >
                <p className="mb-1 font-body text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: accent }}>
                  {type.tagline}
                </p>
                <h3 className="font-heading text-[1.6rem] font-bold uppercase leading-tight text-white sm:text-2xl">{type.name}</h3>
                <ul className="mt-5 flex flex-1 flex-col gap-2.5" role="list">
                  {type.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} aria-hidden="true" />
                      <span className="font-body text-sm leading-snug text-[#E6EAE4]">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/register?delegate=${type.id}`}
                  className="group mt-7 inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-body text-base font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  style={{ background: "linear-gradient(135deg, #078442 0%, #00A85A 100%)" }}
                >
                  Register now<span className="sr-only">: {type.name.toLowerCase()}</span>
                  <ArrowRight
                    className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div
          className="overflow-hidden rounded-3xl border"
          style={{
            borderColor: "rgba(255,255,255,0.10)",
            background: "rgba(12,17,20,0.82)",
          }}
        >
          {/* How registration works */}
          <div className="px-6 py-8 sm:px-8 lg:px-10">
            <p className="mb-6 text-center font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9DA89F]">
              How registration works
            </p>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2" role="list">
              {registrationRules2027.map((rule) => {
                const Icon = RULE_ICONS[rule.id] ?? FileText;
                return (
                  <li key={rule.id} className="flex items-start gap-4">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{ background: "rgba(71,195,79,0.12)" }}
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5 text-[var(--green-bright)]" strokeWidth={1.75} />
                    </span>
                    <span>
                      <span className="mb-1 block font-body text-[15px] font-bold text-[#F4F4EF]">
                        {rule.title}
                      </span>
                      <span className="block font-body text-sm leading-relaxed text-[#B4BEB6]">
                        {rule.body}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
