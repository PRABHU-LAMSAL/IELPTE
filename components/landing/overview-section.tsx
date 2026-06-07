"use client";

import { useState } from "react";
import { FadeIn } from "@/components/motion/fade-in";
import { ExamPreviewMock } from "@/components/landing/exam-preview-mock";
import { SectionLabel } from "@/components/landing/section-label";
import { overviewModules } from "@/data/landing";
import { cn } from "@/lib/utils";

export function OverviewSection() {
  const [active, setActive] = useState(overviewModules[0].id);
  const activeModule =
    overviewModules.find((m) => m.id === active) ?? overviewModules[0];

  return (
    <section id="overview" className="scroll-mt-24 border-t bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <SectionLabel>Overview</SectionLabel>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            What Are IELPTE Practice Tests?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Structured exam simulations that replicate real IELTS and PTE
            computer-delivered conditions — format, timing, and difficulty —
            so you&apos;re fully prepared on test day.
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-12">
          <div className="flex flex-wrap justify-center gap-2">
            {overviewModules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActive(mod.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all",
                  active === mod.id
                    ? "bg-navy text-white shadow-md"
                    : "border border-border bg-surface text-muted-foreground hover:border-accent/30 hover:text-navy"
                )}
              >
                {mod.title}
                {"comingSoon" in mod && mod.comingSoon && (
                  <span className="ml-1.5 text-[10px] uppercase opacity-70">
                    Soon
                  </span>
                )}
              </button>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.15} className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <div
            className={cn(
              "rounded-2xl border p-6 lg:p-8",
              activeModule.accent
            )}
          >
            <h3 className="text-xl font-bold text-navy">
              {activeModule.title} Practice
            </h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {activeModule.description}
            </p>
            <p className="mt-6 text-sm font-medium text-accent">
              Based on real exam patterns
            </p>
          </div>
          <ExamPreviewMock
            moduleLabel={`${activeModule.title} — Mock Test 1`}
          />
        </FadeIn>
      </div>
    </section>
  );
}
