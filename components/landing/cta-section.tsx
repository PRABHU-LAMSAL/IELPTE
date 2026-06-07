"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { ctaTrustBadges } from "@/data/landing";

export function CtaSection() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-navy to-navy-light px-6 py-16 text-center text-white shadow-card sm:px-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Start Practicing for IELTS &amp; PTE Today
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-white/70">
                Get exam-ready with real test experience and performance insights.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
                {ctaTrustBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-2 text-sm text-white/80"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/30">
                      <Check className="h-3 w-3 text-success-light" />
                    </span>
                    {badge}
                  </span>
                ))}
              </div>

              <motion.div
                className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
                whileHover={{ scale: 1.01 }}
              >
                <Button
                  size="lg"
                  className="group h-12 bg-white px-8 text-navy hover:bg-white/90"
                  asChild
                >
                  <Link href="/login">
                    Start Free Test
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="/login">Try Practice Tests</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
