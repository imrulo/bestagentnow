"use client";

import { MotionReveal } from "@/components/MotionReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { AI_STATS } from "@/lib/constants";

export function WhyPremium() {
  return (
    <section
      id="why-premium"
      className="relative py-20 sm:py-28"
      aria-labelledby="why-premium-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow="Market context"
            title="Why this domain matters now"
            description="The AI agent economy is accelerating. Premium names are being acquired faster than ever — secure yours before the window closes."
            id="why-premium-heading"
          />
        </MotionReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AI_STATS.map((stat, index) => (
            <MotionReveal key={stat.label} delay={index * 0.08} as="article">
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-800/50 to-slate-900/80 p-6 text-center">
                <p className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
              </div>
            </MotionReveal>
          ))}
        </div>

        <MotionReveal delay={0.2} className="mt-12">
          <blockquote className="mx-auto max-w-3xl rounded-2xl border border-violet-500/20 bg-violet-500/10 px-6 py-8 text-center">
            <p className="text-lg leading-relaxed text-slate-200 sm:text-xl">
              In the intelligence economy, your domain is the first agent you deploy —
              it works 24/7 building trust before a single line of code ships.
            </p>
          </blockquote>
        </MotionReveal>
      </div>
    </section>
  );
}
