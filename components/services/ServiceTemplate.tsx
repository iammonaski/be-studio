"use client";

import type { ServiceConfig } from "@/lib/services-config";
import { Button } from "@/components/ui/button";
import { DarkCTA } from "@/components/DarkCTA";
import { SectionEyebrow } from "@/components/services/SectionEyebrow";
import { ServiceHero } from "@/components/services/ServiceHero";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface ServiceTemplateProps {
  config: ServiceConfig;
}

const ServiceTemplate = ({ config }: ServiceTemplateProps) => {
  if (!config.templateContent) {
    return <div>Template content not configured</div>;
  }

  const { hero, templateContent } = config;
  const { problem, process, deliverables, pricing, cta } = templateContent;

  return (
    <div className="bg-white">
      {/* HERO */}
      <ServiceHero
        badge={hero.badge}
        title={hero.headline}
        description={hero.subheadline}
        ctaLabel={hero.ctaPrimary}
      />

      {/* PROBLEM */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>Why it matters</SectionEyebrow>
            <h2 className="font-heading mt-3 text-[1.75rem] leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
              {problem.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {problem.description}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3 md:gap-6">
            {problem.painPoints.map((point) => (
              <div
                key={point.desc}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-blue-accent/40 hover:bg-blue-accent/5 md:p-7"
              >
                <div className="font-heading text-2xl font-bold text-cyan-700 md:text-3xl">
                  {point.stat}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-slate-200/70 bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>How we work</SectionEyebrow>
            <h2 className="font-heading mt-3 text-[1.75rem] leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
              {process.title}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {process.steps.map((step, idx) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/70 md:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-blue-accent/10 font-heading text-sm font-bold text-cyan-700">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {step.timeline && (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {step.timeline}
                    </span>
                  )}
                </div>

                <div className="mt-5">
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="text-center">
            <SectionEyebrow>What&apos;s included</SectionEyebrow>
            <h2 className="font-heading mt-3 text-[1.75rem] leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
              {deliverables.title}
            </h2>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {deliverables.items.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4 transition-colors hover:border-blue-accent/40 hover:bg-blue-accent/5"
              >
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-accent/10">
                  <CheckCircle2 className="size-4 text-cyan-700" aria-hidden />
                </span>
                <span className="text-sm leading-snug font-medium text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      {pricing && (
        <section className="border-y border-slate-200/70 bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="text-center">
              <SectionEyebrow>Investment</SectionEyebrow>
              <h2 className="font-heading mt-3 text-[1.75rem] leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
                Investment &amp; Packages
              </h2>
              <p className="mt-4 text-sm text-slate-600 sm:text-base">
                Starting at {pricing.startingAt}
              </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {pricing.packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`rounded-2xl border bg-white p-6 ${
                    pkg.recommended
                      ? "border-dark-accent ring-2 ring-blue-accent/40"
                      : "border-slate-200"
                  }`}
                >
                  {pkg.recommended && (
                    <span className="inline-block rounded-full bg-blue-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      Recommended
                    </span>
                  )}
                  <h3 className="font-heading mt-4 text-xl font-bold text-slate-900">
                    {pkg.name}
                  </h3>
                  <p className="mt-3 font-heading text-3xl font-bold text-slate-900">
                    {pkg.price}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-cyan-700"
                          aria-hidden
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className="mt-6 w-full rounded-full bg-blue-accent text-sm font-bold text-white hover:bg-[#3ac8dd]"
                  >
                    <Link href="/contact">Choose {pkg.name}</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <DarkCTA
        title={cta.title}
        description={cta.description}
        buttonText="Schedule Strategy Call"
      />
    </div>
  );
};

export default ServiceTemplate;
