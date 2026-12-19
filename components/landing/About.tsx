"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { SectionEyebrow } from "@/components/services/SectionEyebrow";
import { useScrollToSection } from "@/hooks/scroll-to-section";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const discoveryMetrics = [
  { label: "Audience clarity", score: "96%", width: "w-[96%]" },
  { label: "Market positioning", score: "90%", width: "w-[90%]" },
  { label: "Brand perception", score: "94%", width: "w-[94%]" },
];

export const About = () => {
  const shouldReduceMotion = useReducedMotion();
  const scrollToSection = useScrollToSection();

  const reveal = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-70px" },
          transition: { duration: 0.5, delay, ease: easeOutExpo },
        };

  return (
    <section className="bg-slate-50 py-20 md:py-28" id="about">
      <div className="mx-auto max-w-6xl px-6">
        {/* ── Header row ── */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-14">
          <motion.div {...reveal(0)} className="lg:col-span-6">
            <SectionEyebrow className="mb-3 block">Why BE Studio</SectionEyebrow>
            <h2 className="font-heading text-3xl font-bold leading-[1.12] tracking-tight text-slate-900 text-balance md:text-4xl">
              Branding goes beyond how your business looks.
            </h2>
          </motion.div>

          <motion.div {...reveal(0.08)} className="lg:col-span-6 lg:pb-1">
            <p className="max-w-lg text-sm leading-relaxed text-slate-600 md:text-base">
              We partner with growing businesses to align strategy, messaging,
              and visual identity so every touchpoint feels intentional and
              built to last.
            </p>
          </motion.div>
        </div>

        {/* ── Editorial Studio Bento ── */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-12">
          {/* Understanding — Alignment Spectrum Visual */}
          <motion.div
            {...reveal(0.1)}
            className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:border-slate-300 sm:grid-cols-12 md:col-span-7"
          >
            <div className="flex flex-col justify-between p-7 sm:col-span-7 md:p-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-700">
                Discovery &amp; Audit
              </span>
              <div className="mt-10">
                <h3 className="font-heading text-xl font-bold text-slate-900">
                  Understanding
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  We learn your business, audience, and market perception before
                  anything is designed.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center border-t border-slate-100 bg-slate-50/70 p-6 sm:col-span-5 sm:border-t-0 sm:border-l">
              <div className="space-y-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
                {discoveryMetrics.map((metric) => (
                  <div key={metric.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
                      <span>{metric.label}</span>
                      <span className="font-semibold tabular-nums text-slate-900">
                        {metric.score}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                      <div
                        className={`h-full rounded-full bg-cyan-700 ${metric.width}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Strategy — Dark Anchor with Positioning Matrix */}
          <motion.div
            {...reveal(0.16)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-dark-accent bg-dark-accent p-7 text-white md:col-span-5 md:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blue-accent/20 blur-3xl transition-opacity duration-500 group-hover:opacity-90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-purple-accent/15 blur-3xl"
            />

            <div className="relative flex items-start justify-between gap-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                Direction &amp; Positioning
              </span>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 backdrop-blur-sm">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 112 72"
                  className="h-16 w-24 text-white/20"
                >
                  <line
                    x1="56"
                    y1="4"
                    x2="56"
                    y2="68"
                    stroke="currentColor"
                    strokeDasharray="2 3"
                  />
                  <line
                    x1="4"
                    y1="36"
                    x2="108"
                    y2="36"
                    stroke="currentColor"
                    strokeDasharray="2 3"
                  />
                  <circle
                    cx="82"
                    cy="18"
                    r="12"
                    className="fill-blue-accent/15 stroke-blue-accent/60 transition-transform duration-300 group-hover:scale-110"
                    strokeWidth="1"
                    style={{ transformOrigin: "82px 18px" }}
                  />
                  <circle cx="82" cy="18" r="3.5" className="fill-blue-accent" />
                </svg>
              </div>
            </div>

            <div className="relative mt-8">
              <h3 className="font-heading text-xl font-bold text-white">
                Strategy
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Every visual decision is backed by a clear brand direction and
                a position that sets you apart.
              </p>
            </div>
          </motion.div>

          {/* Identity — Brand-Book Typography & Swatch Specimen */}
          <motion.div
            {...reveal(0.2)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 transition-all duration-300 hover:border-slate-300 md:col-span-5 md:p-8"
          >
            <div className="relative overflow-hidden rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              {/* Subtle typographic construction lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-6 h-px bg-cyan-700/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-6 h-px bg-cyan-700/15"
              />

              <div className="relative flex items-end justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-700">
                    Visual Language
                  </span>
                  <div className="mt-4 flex items-center gap-1.5">
                    <span className="h-3.5 w-8 rounded-sm bg-dark-accent" />
                    <span className="h-3.5 w-6 rounded-sm bg-blue-accent" />
                    <span className="h-3.5 w-5 rounded-sm bg-purple-accent" />
                    <span className="h-3.5 w-5 rounded-sm border border-slate-200 bg-white" />
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="font-heading select-none text-[4.25rem] font-bold leading-[0.85] tracking-tighter text-slate-900 transition-transform duration-300 group-hover:scale-105"
                >
                  Aa
                </span>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-heading text-xl font-bold text-slate-900">
                Identity
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Typography, color, and art direction crafted into a cohesive
                visual system people remember.
              </p>
            </div>
          </motion.div>

          {/* Growth — Multi-Touchpoint Rollout Visual */}
          <motion.div
            {...reveal(0.24)}
            className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-white to-cyan-50/40 transition-all duration-300 hover:border-slate-300 sm:grid-cols-12 md:col-span-7"
          >
            <div className="flex flex-col justify-between p-7 sm:col-span-7 md:p-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-700">
                Built to Scale
              </span>

              <div className="mt-8">
                <h3 className="font-heading text-xl font-bold text-slate-900">
                  Growth
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Practical guidelines and flexible assets so your brand stays
                  consistent as you expand across channels.
                </p>

                <button
                  type="button"
                  onClick={() => scrollToSection("approach")}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 transition-colors hover:text-slate-900 hover:cursor-pointer"
                >
                  <span>See our process</span>
                  <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>
              </div>
            </div>

            {/* Fanned Touchpoint Frames */}
            <div
              aria-hidden="true"
              className="relative flex min-h-[190px] items-center justify-center overflow-hidden border-t border-slate-100 bg-slate-50/60 p-6 sm:col-span-5 sm:border-t-0 sm:border-l"
            >
              <div className="relative h-36 w-52">
                {/* Print */}
                <div className="absolute left-1 top-5 h-28 w-22 -rotate-10 rounded-xl border border-slate-200/90 bg-white p-3 shadow-sm transition-transform duration-300 group-hover:-translate-x-2 group-hover:-rotate-12">
                  <div className="h-1.5 w-8 rounded-full bg-slate-200" />
                  <div className="mt-2.5 h-12 w-full rounded-lg bg-slate-100" />
                  <p className="mt-2.5 text-[8px] font-semibold uppercase tracking-wider text-slate-400">
                    Print
                  </p>
                </div>

                {/* Web */}
                <div className="absolute left-14 top-1 z-10 h-30 w-24 rounded-xl border border-dark-accent bg-dark-accent p-3 text-white shadow-md transition-transform duration-300 group-hover:-translate-y-1.5">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-accent" />
                    <span className="h-1.5 w-7 rounded-full bg-white/20" />
                  </div>
                  <div className="mt-2.5 h-13 w-full rounded-lg bg-gradient-to-br from-blue-accent/45 to-purple-accent/45" />
                  <p className="mt-2.5 text-[8px] font-semibold uppercase tracking-wider text-cyan-200">
                    Web
                  </p>
                </div>

                {/* Social */}
                <div className="absolute right-1 top-6 h-28 w-22 rotate-10 rounded-xl border border-cyan-700/20 bg-cyan-700 p-3 text-white shadow-sm transition-transform duration-300 group-hover:translate-x-2 group-hover:rotate-12">
                  <div className="h-12 w-full rounded-lg bg-white/15" />
                  <div className="mt-2.5 h-1.5 w-10 rounded-full bg-white/40" />
                  <p className="mt-2 text-[8px] font-semibold uppercase tracking-wider text-cyan-100">
                    Social
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
