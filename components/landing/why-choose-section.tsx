"use client";

import { FadeIn, FadeInItem, FadeInStagger } from "@/components/motion/fade-in";
import { SectionLabel } from "@/components/landing/section-label";
import { whyChooseItems } from "@/data/landing";

export function WhyChooseSection() {
  return (
    <section className="border-t bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <SectionLabel>Why IELPTE</SectionLabel>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Why Choose Our Practice Platform
          </h2>
          <p className="mt-4 text-muted-foreground">
            Built for serious learners who want results — not just question banks.
          </p>
        </FadeIn>

        <FadeInStagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseItems.map((item) => (
            <FadeInItem key={item.title}>
              <div className="h-full rounded-2xl border border-border/60 bg-gradient-to-b from-white to-surface p-6 shadow-soft transition-all hover:border-accent/20 hover:shadow-card">
                <div className="h-1 w-10 rounded-full bg-accent" />
                <h3 className="mt-4 font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </div>
    </section>
  );
}
