"use client";

import { FadeIn } from "@/components/motion/fade-in";
import { CheckList } from "@/components/landing/check-list";
import { SectionLabel } from "@/components/landing/section-label";
import { benefitPoints } from "@/data/landing";
import { Card, CardContent } from "@/components/ui/card";

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="scroll-mt-24 bg-navy py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <SectionLabel className="border-white/20 bg-white/10 text-accent-light">
              Benefits
            </SectionLabel>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Benefits of Using IELPTE Practice Tests
            </h2>
            <p className="mt-4 text-white/60">
              Prepare with confidence using real exam-style practice, instant
              feedback, and data-driven insights designed to improve your
              performance faster.
            </p>
            <CheckList items={benefitPoints} className="mt-8" dark />
          </FadeIn>

          <FadeIn delay={0.15}>
            <Card className="border-white/10 bg-white/5 shadow-2xl backdrop-blur-sm">
              <CardContent className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                  Performance insight
                </p>
                <p className="mt-2 text-4xl font-bold text-accent-light">7.5</p>
                <p className="text-sm text-white/60">Overall band score</p>

                <div className="mt-8 space-y-4">
                  {[
                    { label: "Reading", score: 8.0, pct: 90 },
                    { label: "Listening", score: 7.5, pct: 82 },
                    { label: "Writing", score: 7.0, pct: 74 },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/80">{row.label}</span>
                        <span className="font-semibold">{row.score}</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-light"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                    <p className="text-xs text-white/50">Weak areas</p>
                    <p className="mt-1 text-sm font-medium">Writing Task 2</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                    <p className="text-xs text-white/50">Progress</p>
                    <p className="mt-1 text-sm font-medium text-success-light">
                      +0.5 bands
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
