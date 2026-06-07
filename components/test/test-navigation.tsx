"use client";

import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TestNavigationProps {
  totalQuestions: number;
  currentIndex: number;
  answers: Record<number, string>;
  onNavigate: (index: number) => void;
}

export function TestNavigation({
  totalQuestions,
  currentIndex,
  answers,
  onNavigate,
}: TestNavigationProps) {
  return (
    <div className="flex h-full flex-col bg-navy text-white">
      <div className="border-b border-white/10 px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
          Questions
        </p>
        <p className="mt-1 text-sm font-medium">
          {Object.keys(answers).length} of {totalQuestions} answered
        </p>
      </div>

      <ScrollArea className="flex-1 px-3 py-3">
        <div className="grid grid-cols-5 gap-1.5">
          {Array.from({ length: totalQuestions }, (_, i) => {
            const questionNum = i + 1;
            const isCurrent = i === currentIndex;
            const isAnswered = answers[questionNum] !== undefined;

            return (
              <button
                key={questionNum}
                type="button"
                onClick={() => onNavigate(i)}
                className={cn(
                  "flex h-9 w-full items-center justify-center rounded-lg text-xs font-semibold transition-all",
                  isCurrent
                    ? "bg-accent text-white ring-2 ring-accent/50 ring-offset-1 ring-offset-navy"
                    : isAnswered
                      ? "bg-white/20 text-white hover:bg-white/30"
                      : "bg-white/5 text-white/60 hover:bg-white/15 hover:text-white"
                )}
                aria-label={`Go to question ${questionNum}`}
                aria-current={isCurrent ? "true" : undefined}
              >
                {questionNum}
              </button>
            );
          })}
        </div>
      </ScrollArea>

      <div className="border-t border-white/10 p-4">
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-accent" />
            <span className="text-white/70">Current</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-white/20" />
            <span className="text-white/70">Answered</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-white/5" />
            <span className="text-white/70">Unanswered</span>
          </div>
        </div>
      </div>
    </div>
  );
}
