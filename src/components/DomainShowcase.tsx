"use client";

import { motion } from "framer-motion";
import { Globe2, Lock } from "lucide-react";

import { MotionReveal } from "@/components/MotionReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { DOMAIN } from "@/lib/constants";

export function DomainShowcase() {
  return (
    <section
      className="relative py-20 sm:py-28"
      aria-labelledby="domain-showcase-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow="The asset"
            title="Your brand starts with the domain"
            description="A striking, three-dimensional presentation of the premium name you are acquiring."
            id="domain-showcase-heading"
          />
        </MotionReveal>

        <MotionReveal delay={0.15} className="mt-14">
          <div className="perspective-[1200px] mx-auto max-w-2xl">
            <motion.div
              className="relative rounded-3xl border border-white/15 bg-gradient-to-br from-slate-800/80 via-slate-900/90 to-slate-950 p-8 shadow-2xl shadow-indigo-500/20 sm:p-12"
              style={{ transformStyle: "preserve-3d" }}
              whileHover={{ rotateX: 4, rotateY: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-indigo-500/40 via-violet-500/20 to-cyan-400/30 opacity-60 blur-sm" aria-hidden />
              <div className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                    <Lock className="h-3.5 w-3.5" aria-hidden />
                    Available
                  </span>
                  <Globe2 className="h-6 w-6 text-cyan-400/80" aria-hidden />
                </div>
                <p className="text-center text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                  <span className="text-emerald-400">Best</span>
                  <span className="text-white">Agent.</span>
                  <span className="text-cyan-400">Now</span>
                </p>
                <p className="mt-4 text-center text-sm text-slate-400">
                  {DOMAIN} — registered premium asset
                </p>
                <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-8 text-center text-xs text-slate-400 sm:text-sm">
                  <div>
                    <p className="font-semibold text-white">.Now</p>
                    <p>Premium TLD</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">11</p>
                    <p>Characters</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">AI</p>
                    <p>Category fit</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
