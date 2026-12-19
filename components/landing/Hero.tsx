"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CALENDLY_URL } from "@/lib/calendly";
import { useScrollToSection } from "@/hooks/scroll-to-section";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const auditMetrics = [
  { label: "Positioning clarity", score: "94%", width: "w-[94%]" },
  { label: "Messaging alignment", score: "88%", width: "w-[88%]" },
  { label: "Visual consistency", score: "92%", width: "w-[92%]" },
];

const paletteSwatches = [
  { name: "Ink", hex: "#122933", bg: "bg-dark-accent" },
  { name: "Cyan", hex: "#23BBD3", bg: "bg-blue-accent" },
  { name: "Iris", hex: "#7B79F4", bg: "bg-purple-accent" },
  { name: "Canvas", hex: "#F7FAFB", bg: "bg-[#f7fafb] border border-slate-200" },
];

export default function Hero() {
  const scrollToSection = useScrollToSection();
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: easeOutExpo },
        };

  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-16 md:pt-20 md:pb-28">
      {/* Subtle architectural grid & soft radial fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.35] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
      />

      {/* Faint decorative tiles echoing studio grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 mx-auto max-w-6xl hidden md:block"
      >
        <div className="absolute left-8 top-4 h-12 w-12 rounded-xl bg-slate-100/80" />
        <div className="absolute left-24 top-28 h-10 w-10 rounded-lg bg-slate-100/60" />
        <div className="absolute right-10 top-6 h-12 w-12 rounded-xl bg-slate-100/80" />
        <div className="absolute right-28 top-32 h-9 w-9 rounded-lg bg-cyan-50/90" />
      </div>

      {/* Bottom blend into About section's bg-slate-50 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-slate-50"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* ── Centered Editorial Copy ── */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div {...fadeUp(0)} className="inline-flex justify-center">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-600 shadow-[0_1px_6px_rgba(15,23,42,0.04)] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.18em]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-accent" />
              Brand Strategy &amp; Identity
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.06)}
            className="font-heading mt-4 text-[1.75rem] leading-[1.14] font-bold tracking-tight text-slate-900 sm:mt-6 sm:text-[2.75rem] sm:leading-[1.1] lg:text-[3.65rem] lg:leading-[1.08]"
          >
            Build a stronger brand with{" "}
            <span className="text-cyan-700">clarity</span> and{" "}
            <span className="text-cyan-700">direction</span>.
          </motion.h1>

          <motion.p
            {...fadeUp(0.12)}
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-lg"
          >
            We help growing businesses turn strategy into clear positioning,
            cohesive visual identity, and brand systems built to scale.
          </motion.p>

          {/* ── Balanced CTA Pair ── */}
          <motion.div
            {...fadeUp(0.18)}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-3.5"
          >
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-11 items-center gap-3 rounded-full bg-dark-accent pl-5 pr-1.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-slate-800 sm:h-12 sm:pl-6 sm:pr-2"
            >
              <span>Book a Discovery Call</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-dark-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection("services")}
              className="group inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-800 transition-colors duration-200 hover:border-slate-300 hover:bg-slate-50 hover:cursor-pointer sm:h-12"
            >
              <span>Explore Services</span>
              <ArrowDown className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>
          </motion.div>
        </div>

        {/* ── 3-Card Proof-of-Craft Showcase ── */}
        <motion.div
          {...fadeUp(0.26)}
          className="mt-14 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-12"
        >
          {/* Card 1: Brand Analysis */}
          <Link
            href="/services/brand-analysis"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_16px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-700/30 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] md:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-700">
                  Brand Analysis
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-700" />
              </div>
              <h2 className="font-heading mt-3 text-lg font-bold text-slate-900">
                Clarity before execution
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                Deep brand audits and market positioning before a single pixel
                is designed.
              </p>
            </div>

            <div className="mt-6 space-y-3 rounded-xl bg-slate-50/90 p-4 border border-slate-100">
              {auditMetrics.map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
                    <span>{metric.label}</span>
                    <span className="font-semibold text-slate-900">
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
          </Link>

          {/* Card 2 (Center Focal): Full Brand Build */}
          <Link
            href="/services/full-brand-build"
            className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl border border-dark-accent bg-dark-accent p-6 text-white shadow-[0_12px_32px_rgba(18,41,51,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(18,41,51,0.22)] md:col-span-4"
          >
            <Image
              src="/images/blue-abstract.png"
              alt="BE Graphic Studio sculptural brand identity visual"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover opacity-65 transition-transform duration-500 group-hover:scale-105"
              priority
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-dark-accent via-dark-accent/65 to-dark-accent/25"
            />

            <div className="relative flex items-center justify-between">
              <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-200 backdrop-blur-sm">
                Full Brand Build
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="relative mt-auto pt-12">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-cyan-200/90">
                Strategy + Identity + Launch
              </p>
              <h2 className="font-heading mt-1.5 text-xl font-bold leading-snug text-white">
                Complete brand foundations built for growth
              </h2>
            </div>
          </Link>

          {/* Card 3: Brand Identity System */}
          <Link
            href="/services/brand-identity-system"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_16px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-700/30 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] md:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-700">
                  Identity System
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-700" />
              </div>
              <h2 className="font-heading mt-3 text-lg font-bold text-slate-900">
                Cohesive visual language
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                Typography, color tokens, and guidelines your team can actually
                use.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50/90 p-4">
              <div className="flex items-baseline justify-between border-b border-slate-200/70 pb-3">
                <span className="font-heading text-2xl font-bold tracking-tight text-slate-900">
                  Aa Bb
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  Display · Body Scale
                </span>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {paletteSwatches.map((swatch) => (
                  <div key={swatch.name} className="space-y-1">
                    <div className={`h-7 w-full rounded-md ${swatch.bg}`} />
                    <p className="text-[10px] font-medium text-slate-600">
                      {swatch.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Link>
        </motion.div>

        {/* ── Quiet Trust / Pillar Strip ── */}
        <motion.div
          {...fadeUp(0.32)}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-slate-500"
        >
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-700" />
            Strategy-led direction
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-700" />
            Accessible, scalable brand systems
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-700" />
            Built for growing teams
          </span>
        </motion.div>
      </div>
    </section>
  );
}
