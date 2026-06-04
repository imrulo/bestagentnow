"use client";

import { CheckCircle2 } from "lucide-react";

import { MotionReveal } from "@/components/MotionReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { PREMIUM_FEATURES } from "@/lib/constants";

export function PremiumFeatures() {
  return (
    <section
      className="relative py-20 sm:py-28"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <MotionReveal>
            <SectionHeading
              eyebrow="Premium features"
              title="Everything a serious acquirer expects"
              description="No compromises. A turnkey brand asset ready for product, fundraising, and global launch."
              id="features-heading"
              className="text-left lg:text-left"
            />
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <ul className="space-y-4">
              {PREMIUM_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden
                  />
                  <span className="text-sm text-slate-200 sm:text-base">{feature}</span>
                </li>
              ))}
            </ul>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
