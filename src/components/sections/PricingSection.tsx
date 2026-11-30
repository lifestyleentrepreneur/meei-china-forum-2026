import Link from "next/link";
import { ArrowRight, BedDouble, CreditCard, Factory, FileText, Check, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  passes2027,
  passIncludes2027,
  passExcludes2027,
  registrationRules2027,
} from "@/data/site-content";

// The two 2027 passes (set 1 December 2026), what they include, and how
// registration and payment work (agreed 21 November 2026).
const RULE_ICONS: Record<string, LucideIcon> = {
  room: BedDouble,
  online: CreditCard,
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
            2027{" "}
            <span className="text-[var(--green-bright)]">Delegate Pass</span>
          </SectionHeading>
          <p className="mx-auto mt-4 max-w-xl font-body text-sm leading-relaxed text-[#B4BEB6] sm:text-base">
            One pass, two room options. Both include 5 nights at the Vienna International Hotel and
            the full programme.
          </p>
        </div>

        {/* ── The two passes ── */}
        <ul className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2" role="list">
          {passes2027.map((pass) => (
            <li
              key={pass.id}
              className="flex flex-col rounded-3xl border px-7 py-8 sm:px-9"
              style={{
                borderColor: pass.id === "double" ? "rgba(71,195,79,0.45)" : "rgba(210,167,79,0.45)",
                background: "rgba(12,17,20,0.82)",
              }}
            >
              <p
                className="mb-1 font-body text-[11px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: pass.id === "double" ? "#47C34F" : "#D2A74F" }}
              >
                Delegate Pass
              </p>
              <h3 className="font-heading text-2xl font-bold uppercase text-white">{pass.name}</h3>
              <p className="mt-1 font-body text-sm text-[#9DA89F]">{pass.roomNote}</p>
              <p className="mt-5 flex items-baseline gap-2">
                <span
                  className="font-heading font-bold text-white"
                  style={{ fontSize: "clamp(2.6rem, 6vw, 3.4rem)", lineHeight: 1 }}
                >
                  {pass.priceDisplay}
                </span>
                <span className="font-body text-sm font-semibold text-[#9DA89F]">USD per delegate</span>
              </p>
              <Link
                href={`/register?room=${pass.id}`}
                className="group mt-7 inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-body text-base font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                style={{ background: "linear-gradient(135deg, #078442 0%, #00A85A 100%)" }}
              >
                Register with a {pass.name.toLowerCase()}
                <ArrowRight
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>

        <div
          className="overflow-hidden rounded-3xl border"
          style={{
            borderColor: "rgba(255,255,255,0.10)",
            background: "rgba(12,17,20,0.82)",
          }}
        >
          {/* What's included */}
          <div
            className="grid grid-cols-1 gap-8 border-b px-6 py-8 sm:px-8 md:grid-cols-[1.6fr_1fr] lg:px-10"
            style={{ borderColor: "rgba(255,255,255,0.08)" }}
          >
            <div>
              <p className="mb-4 font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--green-bright)]">
                Included in both passes
              </p>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2" role="list">
                {passIncludes2027.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--green-bright)]" aria-hidden="true" />
                    <span className="font-body text-sm leading-snug text-[#E6EAE4]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D2A74F]">
                Not included
              </p>
              <ul className="flex flex-col gap-2.5" role="list">
                {passExcludes2027.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-[#D2A74F]" aria-hidden="true" />
                    <span className="font-body text-sm leading-snug text-[#B4BEB6]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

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
