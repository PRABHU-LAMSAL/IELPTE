"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { HeroMotion, FloatingOrb } from "@/components/motion/hero-motion";
import { ExamPreviewMock } from "@/components/landing/exam-preview-mock";
import { heroAnchors, heroStats } from "@/data/landing";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(59,130,246,0.12),transparent)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white via-surface to-surface" />
      <FloatingOrb
        className="absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl"
        delay={0}
      />
      <FloatingOrb
        className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-navy/8 blur-3xl"
        delay={2}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <HeroMotion>
            <motion.h1
              className="text-balance text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-[3.25rem]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              Practice Tests to{" "}
              <span className="gradient-text">Improve Your Exam Performance</span>
            </motion.h1>
            <motion.p
              className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Simulate the real exam. Track your performance. Improve faster with
              computer-delivered mock tests designed for IELTS and PTE.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <Button variant="navy" size="lg" asChild className="group h-12 px-6">
                <Link href="/login">
                  Start Free Practice
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="h-12 gap-2">
                <Link href="#overview">
                  <Play className="h-4 w-4 fill-current" />
                  Platform Overview
                </Link>
              </Button>
            </motion.div>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-navy">4.9</span>
              <span className="text-sm text-muted-foreground">User ratings</span>
            </motion.div>
          </HeroMotion>

          <FadeIn delay={0.35} duration={0.7} className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/20 via-transparent to-navy/10 blur-2xl" />
            <ExamPreviewMock className="relative" />
          </FadeIn>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-border/80 pt-10 sm:grid-cols-4 lg:mt-16">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border/60 bg-white px-4 py-5 text-center shadow-soft transition-shadow hover:shadow-card"
            >
              <p className="text-2xl font-bold text-navy sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-sm font-medium text-foreground">{stat.label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{stat.sub}</p>
            </div>
          ))}
        </div>

        <nav
          aria-label="Page sections"
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {heroAnchors.map((anchor) => (
            <Link
              key={anchor.href}
              href={anchor.href}
              className={cn(
                "rounded-full border border-border/80 bg-white px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-soft",
                "transition-all hover:border-accent/30 hover:text-accent"
              )}
            >
              {anchor.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
