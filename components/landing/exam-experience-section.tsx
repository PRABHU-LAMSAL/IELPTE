"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { CheckList } from "@/components/landing/check-list";
import { ExamPreviewMock } from "@/components/landing/exam-preview-mock";
import { SectionLabel } from "@/components/landing/section-label";
import { examExperiencePoints } from "@/data/landing";

const miniStats = [
  { value: "2K+", label: "Questions" },
  { value: "98%", label: "Satisfaction" },
  { value: "4.9", label: "Rating" },
];

export function ExamExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 bg-surface py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <SectionLabel>Real Exam Experience</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Built from Real Exam Experience
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our practice platform is developed using real exam formats and
              insights from computer-delivered IELTS and PTE tests.
            </p>
            <CheckList items={examExperiencePoints} className="mt-8" />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="navy" asChild className="group">
                <Link href="/login">
                  Get Started
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/login">View sample test</Link>
              </Button>
            </div>
            <div className="mt-10 flex gap-8">
              {miniStats.map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-bold text-navy">{s.value}</p>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <ExamPreviewMock />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
