"use client";

import type { ServiceConfig } from "@/lib/services-config";
import { DarkCTA } from "@/components/DarkCTA";
import { CardHoverSurface } from "@/components/services/CardHoverSurface";
import { SectionEyebrow } from "@/components/services/SectionEyebrow";
import { ServiceHero } from "@/components/services/ServiceHero";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface ServiceTemplateProps {
  config: ServiceConfig;
}

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const ServiceTemplate = ({ config }: ServiceTemplateProps) => {
  const shouldReduceMotion = useReducedMotion();

  if (!config.templateContent) {
    return <div>Template content not configured</div>;
  }

  const { hero, templateContent } = config;
  const { problem, process, deliverables, pricing, cta } = templateContent;

  const reveal = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.45, delay, ease: easeOutExpo },
        };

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
          <motion.div {...reveal(0)} className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>Why it matters</SectionEyebrow>
            <h2 className="font-heading mt-3 text-[1.75rem] font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
              {problem.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {problem.description}
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {problem.painPoints.map((point, idx) => (
              <motion.div
                key={point.desc}
                {...reveal(0.06 * idx)}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 md:p-7"
              >
                <div className="font-heading text-2xl font-bold text-slate-900 md:text-3xl">
                  {point.stat}
                </div>
                <p className="mt-4 border-t border-slate-200/70 pt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {point.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-slate-200/70 bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div {...reveal(0)} className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>How we work</SectionEyebrow>
            <h2 className="font-heading mt-3 text-[1.75rem] font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
              {process.title}
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {process.steps.map((step, idx) => (
              <motion.div
                key={step.title}
                {...reveal(0.07 * idx)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors duration-300 hover:bg-slate-50/50 md:p-7"
              >
                <CardHoverSurface />
                <div className="relative">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-700">
                    Stage
                  </span>
                  <h3 className="font-heading mt-4 text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <motion.div {...reveal(0)} className="text-center">
            <SectionEyebrow>What&apos;s included</SectionEyebrow>
            <h2 className="font-heading mt-3 text-[1.75rem] font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
              {deliverables.title}
            </h2>
          </motion.div>

          <motion.div
            {...reveal(0.08)}
            className="mt-12 grid gap-3 sm:grid-cols-2"
          >
            {deliverables.items.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-slate-200/90 bg-slate-50/60 p-4"
              >
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-cyan-50">
                  <CheckCircle2 className="size-3.5 text-cyan-700" aria-hidden />
                </span>
                <span className="text-sm font-medium leading-snug text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRICING */}
      {pricing && (
        <section className="border-y border-slate-200/70 bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div {...reveal(0)} className="text-center">
              <SectionEyebrow>Investment</SectionEyebrow>
              <h2 className="font-heading mt-3 text-[1.75rem] font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
                Investment &amp; Packages
              </h2>
              <p className="mt-4 text-sm text-slate-600 sm:text-base">
                Starting at {pricing.startingAt}
              </p>
            </motion.div>

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {pricing.packages.map((pkg, idx) => {
                const isRec = Boolean(pkg.recommended);
                return (
                  <motion.div
                    key={pkg.name}
                    {...reveal(0.06 * idx)}
                    className={`flex flex-col justify-between rounded-2xl border p-7 ${
                      isRec
                        ? "border-dark-accent bg-dark-accent text-white shadow-[0_12px_32px_rgba(18,41,51,0.14)]"
                        : "border-slate-200/90 bg-white text-slate-900"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                            isRec ? "text-cyan-300" : "text-cyan-700"
                          }`}
                        >
                          {isRec ? "Recommended" : "Package"}
                        </span>
                      </div>
                      <h3
                        className={`font-heading mt-4 text-xl font-bold ${
                          isRec ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {pkg.name}
                      </h3>
                      <p
                        className={`mt-3 font-heading text-3xl font-bold ${
                          isRec ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {pkg.price}
                      </p>
                      <ul className="mt-6 space-y-3 border-t border-current/10 pt-6">
                        {pkg.features.map((feature) => (
                          <li
                            key={feature}
                            className={`flex items-start gap-3 text-sm ${
                              isRec ? "text-slate-300" : "text-slate-600"
                            }`}
                          >
                            <CheckCircle2
                              className={`mt-0.5 size-4 shrink-0 ${
                                isRec ? "text-cyan-300" : "text-cyan-700"
                              }`}
                              aria-hidden
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href="/contact"
                      className={`group mt-8 inline-flex h-11 w-full items-center justify-between rounded-full pl-5 pr-1.5 text-sm font-semibold transition-colors duration-200 ${
                        isRec
                          ? "bg-white text-dark-accent hover:bg-slate-100"
                          : "bg-dark-accent text-white hover:bg-slate-800"
                      }`}
                    >
                      <span>Choose {pkg.name}</span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isRec
                            ? "bg-dark-accent text-white"
                            : "bg-white text-dark-accent"
                        }`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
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
