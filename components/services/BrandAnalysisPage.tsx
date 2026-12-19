"use client";

import { DarkCTA } from "@/components/DarkCTA";
import { CardHoverSurface } from "@/components/services/CardHoverSurface";
import { SectionEyebrow } from "@/components/services/SectionEyebrow";
import { ServiceHero } from "@/components/services/ServiceHero";
import { CALENDLY_URL } from "@/lib/calendly";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const BrandAnalysisPage = () => {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.45, delay, ease: easeOutExpo },
        };
  const approachSteps = [
    {
      icon: BarChart3,
      title: "Understand",
      tag: "Brand audit",
      desc: "Your business, audience, market, and how your brand is perceived today.",
    },
    {
      icon: Target,
      title: "Review",
      tag: "Market & competitor review",
      desc: "Competitor and audience analysis to see where there are opportunities to improve.",
    },
    {
      icon: TrendingUp,
      title: "Recommend",
      tag: "Recommended next steps",
      desc: "Strengths, gaps, and recommendations — clarity for your next move.",
    },
  ];

  const deliverables = [
    "Brand Audit & Market Review",
    "Competitor & Audience Analysis",
    "Strengths, Gaps & Recommendations",
  ];

  const idealClients = [
    {
      icon: TrendingUp,
      title: "Growing businesses",
      desc: "Building a stronger brand with room to grow into the next stage.",
    },
    {
      icon: Zap,
      title: "Startups & early-stage founders",
      desc: "Laying a clear foundation before investing in a larger brand engagement.",
    },
    {
      icon: Users,
      title: "Established companies",
      desc: "Improving or evolving a brand as direction, audience, or market changes.",
    },
  ];

  const stats = [
    { value: "87%", label: "Client satisfaction" },
    { value: "3–5×", label: "Average ROI in 12 months" },
    { value: "50+", label: "Brands transformed" },
  ];

  const problemPoints = [
    {
      stat: "Clarity",
      desc: "Something is not working, but you need clarity before investing in a larger engagement.",
    },
    {
      stat: "Direction",
      desc: "Every decision is intentional — grounded in your goals, audience, and long-term vision, not trends alone.",
    },
    {
      stat: "Perception",
      desc: "Businesses need to clearly communicate who they are, what they stand for, and how they want to be perceived.",
    },
  ];

  return (
    <div className="bg-white">
      {/* HERO */}
      <ServiceHero
        badge="Clarity First"
        title={
          <>
            Understand where{" "}
            <span className="text-cyan-700">your brand stands.</span>
          </>
        }
        description="Understand where your brand stands, how it is perceived, and where there are opportunities to improve."
        ctaLabel="Book a discovery call"
        stats={stats}
      />

      {/* WHY ANALYSIS */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>Why start here</SectionEyebrow>
            <h2 className="font-heading mt-3 text-[1.75rem] leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
              Branding goes beyond how your business looks.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              At BE Graphic Studio, we believe building a strong brand takes
              more than good design. It requires a clear understanding of your
              business, a defined position, purposeful communication, and a
              visual identity that brings everything together.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {problemPoints.map((item, idx) => (
              <motion.div
                key={item.stat}
                {...reveal(0.06 * idx)}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 md:p-7"
              >
                <div className="font-heading text-xl font-bold text-slate-900 md:text-2xl">
                  {item.stat}
                </div>
                <p className="mt-4 border-t border-slate-200/70 pt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="border-y border-slate-200/70 bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div {...reveal(0)} className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>How we work</SectionEyebrow>
            <h2 className="font-heading mt-3 text-[1.75rem] leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
              Build the brand your business actually needs.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              We start by understanding your business and how it is perceived.
              That guides what needs to change, from positioning and messaging
              to identity and the systems that keep it consistent.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {approachSteps.map((step, idx) => (
              <motion.div
                key={step.title}
                {...reveal(0.07 * idx)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors duration-300 hover:bg-slate-50/50 md:p-7"
              >
                <CardHoverSurface />
                <div className="relative">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-700">
                    {step.tag}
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

      {/* WHAT'S INCLUDED */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <motion.div {...reveal(0)} className="text-center">
            <SectionEyebrow>What&apos;s included</SectionEyebrow>
            <h2 className="font-heading mt-3 text-[1.75rem] leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
              Clarity for your next move.
            </h2>
          </motion.div>

          <motion.div {...reveal(0.08)} className="mt-10 grid gap-3 sm:grid-cols-3">
            {deliverables.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-slate-200/90 bg-slate-50/60 p-4"
              >
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-cyan-50">
                  <CheckCircle2 className="size-3.5 text-cyan-700" aria-hidden />
                </span>
                <span className="text-sm leading-snug font-medium text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            {...reveal(0.14)}
            className="mt-6 flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between md:p-7"
          >
            <div>
              <h3 className="font-heading text-base font-bold text-slate-900">
                Not sure which path is right?
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Book a free 30-min call — no commitment needed.
              </p>
            </div>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-11 shrink-0 items-center gap-2.5 self-start rounded-full bg-dark-accent pl-5 pr-1.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-slate-800 sm:self-auto"
            >
              <span>Let&apos;s talk</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-dark-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* WHO WE WORK WITH */}
      <section className="border-t border-slate-200/70 bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div {...reveal(0)} className="text-center">
            <SectionEyebrow>Who we work with</SectionEyebrow>
            <h2 className="font-heading mx-auto mt-3 max-w-3xl text-[1.75rem] leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl md:text-[2.6rem]">
              Growing businesses, startups, and established companies.
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {idealClients.map((client, idx) => (
              <motion.div
                key={client.title}
                {...reveal(0.06 * idx)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors duration-300 hover:bg-slate-50/50 md:p-7"
              >
                <CardHoverSurface />
                <div className="relative">
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    {client.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {client.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <DarkCTA
        title="Let's build a brand that works."
        description="You don't need everything figured out. Tell us where you are, and we'll map the path forward together."
        footnote="Starting from ₦150,000 · Scope flexibility · Flexible payment plans"
      />
    </div>
  );
};

export default BrandAnalysisPage;
