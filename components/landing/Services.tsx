"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionEyebrow } from "@/components/services/SectionEyebrow";

type Service = {
  title: string;
  tagline: string;
  description: string;
  items: string[];
  slug: string;
};

const flagship: Service = {
  title: "Full Brand Build",
  tagline: "Flagship Service",
  description:
    "A comprehensive engagement for businesses looking to establish a strong brand foundation or build a complete brand system from the ground up.",
  items: [
    "Brand Analysis & Strategic Direction",
    "Positioning, Communication & Visual Identity",
    "Brand Applications, Systems & Guidelines",
  ],
  slug: "full-brand-build",
};

const coreRow: Service[] = [
  {
    title: "Brand Analysis",
    tagline: "Clarity First",
    description:
      "Understand where your brand stands, how it is perceived, and where there are opportunities to improve.",
    items: [
      "Brand Audit & Market Review",
      "Competitor & Audience Analysis",
      "Strengths, Gaps & Recommendations",
    ],
    slug: "brand-analysis",
  },
  {
    title: "Brand Strategy",
    tagline: "Define Your Direction",
    description:
      "Establish a clear direction for your brand—what it stands for, who it serves, and how it communicates value.",
    items: [
      "Purpose, Vision & Values",
      "Audience & Positioning",
      "Messaging & Brand Voice",
    ],
    slug: "brand-strategy",
  },
  {
    title: "Brand Identity System",
    tagline: "Look the Part",
    description:
      "Translate strategy into a distinctive visual identity that communicates your brand's character with consistency.",
    items: [
      "Primary & Secondary Logos",
      "Colour & Typography System",
      "Graphic Language & Guidelines",
    ],
    slug: "brand-identity-system",
  },
];

const scaleRow: Service[] = [
  {
    title: "Brand Repositioning",
    tagline: "Evolve & Grow",
    description:
      "Help established businesses evolve their brand to reflect changes in direction, offerings, audience, or market position.",
    items: [
      "Current Brand & Positioning Review",
      "Strategic Repositioning & Messaging",
      "Visual Identity Evolution & Rollout",
    ],
    slug: "brand-repositioning",
  },
  {
    title: "Brand Growth Assets",
    tagline: "Scale Consistently",
    description:
      "Practical brand applications and creative systems that help your business stay consistent across every marketing touchpoint.",
    items: [
      "Social Media Design Systems",
      "Marketing & Campaign Templates",
      "Pitch Decks & Presentation Templates",
    ],
    slug: "brand-growth-assets",
  },
];

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

function CardHoverSurface() {
  return (
    <>
      {/* Subtle drafting dot-grid revealed on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:14px_14px] opacity-0 transition-opacity duration-300 group-hover:opacity-45"
      />
      {/* Print-studio registration crop marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l-[1.5px] border-t-[1.5px] border-dark-accent/70 opacity-0 scale-75 transition-all duration-200 ease-out group-hover:opacity-100 group-hover:scale-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r-[1.5px] border-t-[1.5px] border-dark-accent/70 opacity-0 scale-75 transition-all duration-200 ease-out group-hover:opacity-100 group-hover:scale-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b-[1.5px] border-l-[1.5px] border-dark-accent/70 opacity-0 scale-75 transition-all duration-200 ease-out group-hover:opacity-100 group-hover:scale-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b-[1.5px] border-r-[1.5px] border-dark-accent/70 opacity-0 scale-75 transition-all duration-200 ease-out group-hover:opacity-100 group-hover:scale-100"
      />
    </>
  );
}

export function Services() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.45, delay, ease: easeOutExpo },
        };

  return (
    <section className="bg-white py-20 md:py-28" id="services">
      <div className="mx-auto max-w-6xl px-6">
        {/* ── Header ── */}
        <motion.div {...reveal(0)} className="max-w-2xl">
          <SectionEyebrow className="mb-3 block">Core Services</SectionEyebrow>
          <h2 className="font-heading text-3xl font-bold leading-[1.12] tracking-tight text-slate-900 text-balance md:text-4xl">
            Branding built around what you need.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 md:text-base">
            From understanding your business to building its identity and
            scaling its presence—every service we offer is designed to work
            together.
          </p>
        </motion.div>

        {/* ── Balanced Bento Grid ── */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-12">
          {/* Row 1: Flagship Full Brand Build */}
          <motion.div {...reveal(0.06)} className="md:col-span-12">
            <Link
              href={`/services/${flagship.slug}`}
              className="group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-dark-accent bg-dark-accent text-white transition-transform duration-200 active:scale-[0.995] lg:grid-cols-12"
            >
              {/* Ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-accent/15 blur-3xl transition-opacity duration-500 group-hover:opacity-90"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-purple-accent/15 blur-3xl"
              />

              <div className="relative flex flex-col justify-between p-8 md:p-10 lg:col-span-7">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                    {flagship.tagline}
                  </span>
                  <h3 className="font-heading mt-4 text-2xl font-bold leading-tight text-white md:text-3xl">
                    {flagship.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300 md:text-base">
                    {flagship.description}
                  </p>
                </div>

                <div className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-white">
                  <span>Explore service</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-dark-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              <div className="relative flex flex-col justify-center border-t border-white/10 bg-white/[0.04] p-8 md:p-10 lg:col-span-5 lg:border-t-0 lg:border-l">
                <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  What&apos;s included
                </p>
                <ul className="space-y-4">
                  {flagship.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-200"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          </motion.div>

          {/* Row 2: 3 Equal Columns */}
          {coreRow.map((service, i) => (
            <motion.div
              key={service.slug}
              {...reveal(0.1 + i * 0.05)}
              className="md:col-span-4"
            >
              <Link
                href={`/services/${service.slug}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 transition-colors duration-300 hover:bg-slate-50/60 active:scale-[0.99]"
              >
                <CardHoverSurface />
                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-700">
                      {service.tagline}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition-all duration-200 group-hover:border-dark-accent group-hover:bg-dark-accent group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="font-heading mt-5 text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="relative mt-6 flex flex-wrap gap-1.5 border-t border-slate-100 pt-5">
                  {service.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-slate-100/85 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors duration-200 group-hover:bg-white group-hover:text-slate-900"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}

          {/* Row 3: 2 Wide Split Columns (no orphan slot) */}
          {scaleRow.map((service, i) => (
            <motion.div
              key={service.slug}
              {...reveal(0.24 + i * 0.06)}
              className="md:col-span-6"
            >
              <Link
                href={`/services/${service.slug}`}
                className="group relative grid h-full grid-cols-1 overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-colors duration-300 hover:bg-slate-50/40 active:scale-[0.99] sm:grid-cols-12"
              >
                <CardHoverSurface />
                <div className="relative flex flex-col justify-between p-7 sm:col-span-7">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-700">
                      {service.tagline}
                    </span>
                    <h3 className="font-heading mt-4 text-xl font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-slate-900">
                    <span>Explore service</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-cyan-700 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <div className="flex flex-col justify-center border-t border-slate-100 bg-slate-50/70 p-6 sm:col-span-5 sm:border-t-0 sm:border-l">
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Deliverables
                  </p>
                  <ul className="space-y-2.5">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-snug text-slate-600"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-700/70" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
