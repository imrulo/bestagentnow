"use client";

import { motion } from "framer-motion";
import { Shield, Sparkles, Zap } from "lucide-react";

import { NeuralBackground } from "@/components/NeuralBackground";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CTA, HERO } from "@/lib/constants";

export function Hero() {
  return (
    <section
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
      aria-labelledby="hero-heading"
    >
      <NeuralBackground />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300">
            <Sparkles className="h-4 w-4 text-cyan-400" aria-hidden />
            Premium domain acquisition
          </p>
          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Own the{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Future of Intelligence
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {HERO.subheadline}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton className="w-full sm:w-auto px-8 py-3.5">
              {CTA.secure}
            </WhatsAppButton>
            <WhatsAppButton variant="outline" className="w-full sm:w-auto px-8 py-3.5">
              {CTA.negotiate}
            </WhatsAppButton>
          </div>
          <ul
            className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
            aria-label="Trust signals"
          >
            {HERO.trustSignals.map((signal, i) => {
              const icons = [Shield, Zap, Sparkles, Shield];
              const Icon = icons[i] ?? Shield;
              return (
                <li
                  key={signal}
                  className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-4 text-center"
                >
                  <Icon className="h-5 w-5 text-cyan-400" aria-hidden />
                  <span className="text-xs font-medium text-slate-300 sm:text-sm">
                    {signal}
                  </span>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
