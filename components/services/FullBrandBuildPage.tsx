import { DarkCTA } from "@/components/DarkCTA";
import { CardHoverSurface } from "@/components/services/CardHoverSurface";
import { SectionEyebrow } from "@/components/services/SectionEyebrow";
import { ServiceHero } from "@/components/services/ServiceHero";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function FullBrandBuildPage() {
  const corePillars = [
    {
      tag: "Foundation",
      title: "Strategic Foundation",
      desc: "Deep-dive brand analysis and positioning strategy that defines your unique competitive advantage.",
      featured: false,
    },
    {
      tag: "Identity",
      title: "Visual Identity System",
      desc: "Comprehensive design system including logos, typography, colour palettes, and brand guidelines.",
      featured: true,
    },
    {
      tag: "Launch",
      title: "Market Rollout",
      desc: "Complete marketing asset suite, social media systems, and launch collateral for a global presence.",
      featured: false,
    },
  ];

  const exclusiveBenefits = [
    "Priority support & dedicated brand manager",
    "6 months of strategic brand governance",
    "Executive-level brand audit & roadmap",
    "Complete digital & print asset library",
    "Custom motion design & social systems",
    "Founder-level strategy workshops",
  ];

  return (
    <div className="bg-white">
      {/* HERO */}
      <ServiceHero
        badge="Flagship Experience"
        title={
          <>
            The <span className="text-cyan-700">Definitive</span> Brand
            Foundation
          </>
        }
        description="Our most prestigious partnership. A strategic 12-week transformation that takes your brand from its current state to market-leading authority."
        ctaLabel="Start Your Project"
      />

      {/* PILLARS */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>What&apos;s included</SectionEyebrow>
            <h2 className="font-heading mt-3 text-[1.75rem] leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
              One Partnership.{" "}
              <span className="text-cyan-700">Zero Fragmentation.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Stop juggling multiple agencies. We handle the entire brand
              ecosystem under one roof, ensuring perfect alignment between
              strategy and aesthetics.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {corePillars.map((pillar) => (
              <div
                key={pillar.title}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 md:p-7 ${
                  pillar.featured
                    ? "border-dark-accent bg-dark-accent text-white shadow-[0_12px_32px_rgba(18,41,51,0.14)]"
                    : "border-slate-200/90 bg-white text-slate-900 transition-colors duration-300 hover:bg-slate-50/50"
                }`}
              >
                {!pillar.featured && <CardHoverSurface />}
                <div className="relative">
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                      pillar.featured ? "text-cyan-300" : "text-cyan-700"
                    }`}
                  >
                    {pillar.tag}
                  </span>
                  <h3
                    className={`font-heading mt-4 text-xl font-bold ${
                      pillar.featured ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      pillar.featured ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY FLAGSHIP */}
      <section className="border-y border-slate-200/70 bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative order-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm lg:order-1">
              <div className="relative aspect-4/3 overflow-hidden rounded-xl">
                <Image
                  src="/images/blue-abstract.png"
                  alt="Executive Support"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <SectionEyebrow>Why the flagship</SectionEyebrow>
              <h2 className="font-heading mt-3 text-[1.75rem] leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
                Why the <span className="text-cyan-700 italic">Flagship</span>?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Designed for founders who value speed, consistency, and market
                dominance. This isn&apos;t just a service—it&apos;s an investment in
                your company&apos;s legacy.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {exclusiveBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-cyan-50">
                      <CheckCircle2 className="size-3.5 text-cyan-700" aria-hidden />
                    </span>
                    <span className="text-sm leading-snug font-medium text-slate-700">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <DarkCTA
        title={
          <>
            Ready for <span className="text-blue-accent italic">Absolute</span>{" "}
            Clarity?
          </>
        }
        description="The Full Brand Build is a 12-week high-fidelity sprint. We only partner with 2 businesses per quarter to ensure zero compromise in quality."
        buttonText="Schedule Strategy Call"
      >
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/5 py-5">
          {[
            { label: "Duration", value: "12 Weeks" },
            { label: "Typical Investment", value: "₦500K+" },
            { label: "ROI Potential", value: "10–20×" },
          ].map((item) => (
            <div key={item.label} className="px-2 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-200">
                {item.label}
              </p>
              <p className="mt-2 font-heading text-lg font-bold text-white sm:text-2xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </DarkCTA>
    </div>
  );
}
