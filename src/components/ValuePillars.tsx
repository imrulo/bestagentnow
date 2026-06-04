"use client";

import { Crown, Layers, Sparkles, Zap } from "lucide-react";

import { MotionReveal } from "@/components/MotionReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { VALUE_PILLARS } from "@/lib/constants";

const iconMap = {
  crown: Crown,
  sparkles: Sparkles,
  layers: Layers,
  zap: Zap,
} as const;

export function ValuePillars() {
  return (
    <section
      id="value"
      className="relative py-20 sm:py-28"
      aria-labelledby="value-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow="Value"
            title="Four pillars of premium domain value"
            description="Why BestAgent.Now is more than a URL — it is strategic infrastructure for your AI brand."
            id="value-heading"
          />
        </MotionReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PILLARS.map((pillar, index) => {
            const Icon = iconMap[pillar.icon];
            return (
              <MotionReveal key={pillar.title} delay={index * 0.08} as="article">
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-indigo-500/40 hover:bg-white/[0.07]">
                  <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-indigo-600/30 to-violet-600/30 p-3">
                    <Icon className="h-6 w-6 text-cyan-300" aria-hidden />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
