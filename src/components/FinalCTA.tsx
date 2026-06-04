"use client";

import { MotionReveal } from "@/components/MotionReveal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CTA } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section
      className="relative py-20 sm:py-28"
      aria-labelledby="final-cta-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-indigo-600/20 via-violet-600/20 to-cyan-500/10 px-6 py-14 text-center sm:px-12">
            <h2
              id="final-cta-heading"
              className="text-3xl font-bold text-white sm:text-4xl"
            >
              Ready to own{" "}
              <span className="text-emerald-400">Best</span>
              <span>Agent.</span>
              <span className="text-cyan-400">Now</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              Message us on WhatsApp to secure the domain, discuss terms, and move
              forward with a direct transfer.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <WhatsAppButton className="px-8 py-3.5">
                {CTA.talk}
              </WhatsAppButton>
              <WhatsAppButton variant="outline" className="px-8 py-3.5">
                {CTA.secure}
              </WhatsAppButton>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
