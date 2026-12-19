"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export interface ServiceHeroStat {
  value: string;
  label: string;
}

interface ServiceHeroProps {
  badge: string;
  title: React.ReactNode;
  description: string;
  ctaLabel: string;
  ctaHref?: string;
  stats?: ServiceHeroStat[];
}

export function ServiceHero({
  badge,
  title,
  description,
  ctaLabel,
  ctaHref = "/contact",
  stats,
}: ServiceHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: easeOutExpo },
        };

  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-white pt-10 pb-16 md:pt-16 md:pb-24">
      {/* Subtle architectural grid & radial fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.35] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
      />

      {/* Faint decorative studio tiles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-8 mx-auto hidden max-w-6xl md:block"
      >
        <div className="absolute left-8 top-6 h-11 w-11 rounded-xl bg-slate-100/80" />
        <div className="absolute left-24 top-28 h-9 w-9 rounded-lg bg-slate-100/60" />
        <div className="absolute right-10 top-6 h-11 w-11 rounded-xl bg-slate-100/80" />
        <div className="absolute right-28 top-32 h-9 w-9 rounded-lg bg-cyan-50/90" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div {...fadeUp(0)} className="inline-flex justify-center">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-600 shadow-[0_1px_6px_rgba(15,23,42,0.04)] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.18em]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-accent" />
              {badge}
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.09)}
            className="font-heading mt-4 text-[1.75rem] font-bold leading-[1.14] tracking-tight text-slate-900 sm:mt-6 sm:text-[2.75rem] sm:leading-[1.1] lg:text-[3.5rem] lg:leading-[1.08]"
          >
            {title}
          </motion.h1>

          <motion.p
            {...fadeUp(0.14)}
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-lg"
          >
            {description}
          </motion.p>

          <motion.div
            {...fadeUp(0.19)}
            className="mt-8 flex justify-center"
          >
            <Link
              href={ctaHref}
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-dark-accent pl-6 pr-2 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-slate-800"
            >
              <span>{ctaLabel}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-dark-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        </div>

        {stats && stats.length > 0 && (
          <motion.div
            {...fadeUp(0.25)}
            className="mx-auto mt-12 grid max-w-4xl grid-cols-3 divide-x divide-slate-200/80 rounded-2xl border border-slate-200/90 bg-white py-5 shadow-[0_2px_16px_rgba(15,23,42,0.03)] sm:px-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="px-2 text-center sm:px-6">
                <div className="font-heading text-xl font-bold text-slate-900 sm:text-2xl md:text-3xl">
                  {stat.value}
                </div>
                <div className="mx-auto mt-1 max-w-32 text-[10px] leading-snug text-slate-500 sm:text-xs">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
