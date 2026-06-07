"use client";

import {
  BookOpen,
  Headphones,
  Mic,
  PenLine,
  type LucideIcon,
} from "lucide-react";
import { FadeIn, FadeInItem, FadeInStagger } from "@/components/motion/fade-in";
import { AnimatedCard } from "@/components/motion/animated-card";
import { SectionLabel } from "@/components/landing/section-label";
import { Card, CardContent } from "@/components/ui/card";
import { testCategories } from "@/data/tests";

const categoryIconMap: Record<string, LucideIcon> = {
  BookOpen,
  Headphones,
  PenLine,
  Mic,
};

export function MockTestsSection() {
  return (
    <section id="categories" className="scroll-mt-24 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <SectionLabel>Mock Tests</SectionLabel>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Mock Test Categories
          </h2>
          <p className="mt-4 text-muted-foreground">
            Practice across all exam modules with full-length timed tests.
          </p>
        </FadeIn>

        <FadeInStagger
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          staggerDelay={0.1}
        >
          {testCategories.map((cat) => {
            const Icon = categoryIconMap[cat.icon] ?? BookOpen;
            const disabled = "disabled" in cat && cat.disabled;
            return (
              <FadeInItem key={cat.id}>
                <AnimatedCard hoverLift={!disabled}>
                  <Card
                    className={`h-full border-border/60 shadow-soft ${
                      disabled
                        ? "opacity-60"
                        : "hover:border-accent/20 hover:shadow-card"
                    }`}
                  >
                    <CardContent className="p-6">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${cat.color}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-4 font-semibold">{cat.title}</h3>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        {cat.description}
                      </p>
                      <p className="mt-4 text-sm font-medium text-accent">
                        {cat.testCount > 0
                          ? `${cat.testCount} tests available`
                          : "Coming soon"}
                      </p>
                    </CardContent>
                  </Card>
                </AnimatedCard>
              </FadeInItem>
            );
          })}
        </FadeInStagger>
      </div>
    </section>
  );
}
