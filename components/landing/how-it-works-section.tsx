"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn, FadeInItem, FadeInStagger } from "@/components/motion/fade-in";
import { SectionLabel } from "@/components/landing/section-label";
import { howItWorksSteps } from "@/data/landing";

export function HowItWorksSection() {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-t bg-surface py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <SectionLabel>Process</SectionLabel>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            How Our Practice Platform Works
          </h2>
          <p className="mt-4 text-muted-foreground">
            Four simple steps from your first mock test to measurable improvement.
          </p>
        </FadeIn>

        <FadeInStagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorksSteps.map((item) => (
            <FadeInItem key={item.step}>
              <div className="group relative h-full rounded-2xl border border-border/60 bg-white p-6 shadow-soft transition-all hover:border-accent/20 hover:shadow-card">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                  {item.step}
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent">
                  Step {item.step}
                </p>
                <h3 className="mt-3 font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </FadeInItem>
          ))}
        </FadeInStagger>

        <FadeIn className="mt-12 text-center">
          <Button variant="navy" size="lg" asChild className="group">
            <Link href="/login">
              Book Your Free Demo Today
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
