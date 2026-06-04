"use client";

import { Clock, TrendingUp } from "lucide-react";

import { MotionReveal } from "@/components/MotionReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ACQUISITION, CTA } from "@/lib/constants";

export function AcquisitionOpportunity() {
  return (
    <section
      id="opportunity"
      className="relative py-20 sm:py-28"
      aria-labelledby="opportunity-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-950 p-8 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="Acquisition"
                  title="Exclusive opportunity"
                  description="This premium asset is offered directly — transparent pricing, fast negotiation, serious buyers only."
                  id="opportunity-heading"
                  className="text-left"
                />
                <p className="mt-6 flex items-center gap-2 text-sm text-amber-300/90">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden />
                  {ACQUISITION.urgency}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/30 p-8 text-center lg:text-left">
                <p className="text-sm font-medium uppercase tracking-widest text-slate-400">
                  Indicative range
                </p>
                <p className="mt-2 text-4xl font-bold text-white sm:text-5xl">
                  {ACQUISITION.priceRange}
                </p>
                <p className="mt-3 text-sm text-slate-400">{ACQUISITION.note}</p>
                <div className="mt-6 flex items-center justify-center gap-2 text-emerald-400 lg:justify-start">
                  <TrendingUp className="h-5 w-5" aria-hidden />
                  <span className="text-sm font-medium">Value appreciating with AI adoption</span>
                </div>
                <WhatsAppButton className="mt-8 w-full sm:w-auto">
                  {CTA.acquire}
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
