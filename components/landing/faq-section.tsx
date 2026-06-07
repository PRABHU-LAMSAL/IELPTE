"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FadeIn, FadeInItem, FadeInStagger } from "@/components/motion/fade-in";
import { SectionLabel } from "@/components/landing/section-label";
import { faqItems } from "@/data/landing";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 border-t bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </FadeIn>

        <FadeInStagger className="mt-12 space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <FadeInItem key={item.question}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-all",
                    isOpen
                      ? "border-accent/30 bg-accent/5 shadow-soft"
                      : "border-border/60 bg-surface hover:border-accent/20"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-navy">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-muted-foreground transition-transform",
                        isOpen && "rotate-180 text-accent"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-accent/10 px-5 pb-4 pt-0">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              </FadeInItem>
            );
          })}
        </FadeInStagger>
      </div>
    </section>
  );
}
