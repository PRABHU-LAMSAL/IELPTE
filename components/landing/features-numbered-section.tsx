"use client";

import {
  BarChart3,
  Brain,
  LayoutGrid,
  Layers,
} from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { ArrowLink } from "@/components/landing/arrow-link";
import { SectionLabel } from "@/components/landing/section-label";
import { numberedFeatures } from "@/data/landing";
import { cn } from "@/lib/utils";

const featureVisuals = [
  { icon: Layers, bars: [40, 70, 55, 85, 60] },
  { icon: BarChart3, bars: [65, 45, 80, 50, 90] },
  { icon: LayoutGrid, bars: [50, 75, 60, 70, 55] },
  { icon: Brain, bars: [55, 60, 75, 45, 80] },
];

export function FeaturesNumberedSection() {
  return (
    <section id="features" className="scroll-mt-24 border-t bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <SectionLabel>Features</SectionLabel>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Powerful Features for Effective Practice
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything you need to prepare with confidence — in one platform.
          </p>
        </FadeIn>

        <div className="mt-16 space-y-24">
          {numberedFeatures.map((feature, index) => {
            const visual = featureVisuals[index];
            const Icon = visual.icon;
            const reversed = index % 2 === 1;

            return (
              <FadeIn key={feature.number} delay={index * 0.05}>
                <div
                  className={cn(
                    "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
                    reversed && "lg:[&>*:first-child]:order-2"
                  )}
                >
                  <div>
                    <span className="text-5xl font-bold text-accent/20">
                      /{feature.number}
                    </span>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-navy">
                      {feature.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                    <div className="mt-6">
                      <ArrowLink href={feature.href}>{feature.cta}</ArrowLink>
                    </div>
                  </div>

                  <div className="relative rounded-2xl border border-border/60 bg-gradient-to-br from-surface to-white p-8 shadow-card">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-navy">
                          IELPTE Dashboard
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Live performance preview
                        </p>
                      </div>
                    </div>
                    <div className="mt-6 flex h-28 items-end justify-between gap-2">
                      {visual.bars.map((h, i) => (
                        <div
                          key={i}
                          className="w-full rounded-t-md bg-gradient-to-t from-accent to-accent-light"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {["Reading", "Listening", "Writing"].map((label) => (
                        <div
                          key={label}
                          className="rounded-lg bg-muted/50 px-2 py-2 text-center text-[10px] font-medium text-muted-foreground"
                        >
                          {label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
