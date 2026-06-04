"use client";

import { Quote } from "lucide-react";

import { MotionReveal } from "@/components/MotionReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <section
      className="relative py-20 sm:py-28"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow="Social proof"
            title="Trusted by AI founders"
            description="Fictional perspectives from leaders who understand what a category-defining domain unlocks."
            id="testimonials-heading"
          />
        </MotionReveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <MotionReveal key={item.name} delay={index * 0.1} as="article">
              <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6">
                <Quote className="h-8 w-8 text-indigo-400/60" aria-hidden />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </figcaption>
              </figure>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
