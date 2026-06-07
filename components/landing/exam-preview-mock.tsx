"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ExamPreviewMockProps {
  className?: string;
  moduleLabel?: string;
}

export function ExamPreviewMock({
  className,
  moduleLabel = "Academic Reading — Mock Test 1",
}: ExamPreviewMockProps) {
  return (
    <Card
      className={cn(
        "overflow-hidden border-border/60 shadow-card ring-1 ring-black/5",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b bg-navy px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-white/30" />
          <span className="h-3 w-3 rounded-full bg-white/20" />
          <span className="h-3 w-3 rounded-full bg-white/20" />
        </div>
        <span className="flex-1 truncate text-center text-xs text-white/60">
          {moduleLabel}
        </span>
        <span className="rounded bg-danger-light px-2 py-0.5 font-mono text-xs font-semibold text-danger">
          58:42
        </span>
      </div>
      <CardContent className="grid gap-0 p-0 md:grid-cols-5">
        <div className="hidden bg-navy p-4 md:col-span-1 md:block">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-white/40">
            Questions
          </p>
          <div className="grid grid-cols-3 gap-1">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <div
                key={n}
                className={cn(
                  "flex h-7 items-center justify-center rounded text-[10px] font-semibold",
                  n === 1
                    ? "bg-accent text-white"
                    : n <= 4
                      ? "bg-white/20 text-white"
                      : "bg-white/5 text-white/50"
                )}
              >
                {n}
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-3 space-y-3 p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Reading Passage
          </p>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            Urban green spaces have played a vital role in city planning for
            centuries. Reformers advocated for public parks to improve public
            health and social wellbeing...
          </p>
          <div className="rounded-xl border border-accent/30 bg-accent/5 p-4">
            <p className="text-sm font-medium text-navy">
              Q1. According to the passage, what was one reason reformers
              advocated for public parks?
            </p>
            <div className="mt-3 space-y-2">
              {["A", "B", "C", "D"].map((opt) => (
                <div
                  key={opt}
                  className="flex items-center gap-2 rounded-lg border border-border/80 bg-white px-3 py-2 text-xs text-muted-foreground"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-border text-[10px] font-semibold">
                    {opt}
                  </span>
                  <span className="h-2 flex-1 rounded bg-muted" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="hidden border-l bg-muted/30 p-4 md:col-span-1 md:block">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Performance
          </p>
          <div className="mt-3 space-y-2">
            <div className="rounded-lg bg-white p-2 shadow-soft">
              <p className="text-[10px] text-muted-foreground">Score</p>
              <p className="text-lg font-bold text-accent">7.5</p>
            </div>
            <div className="h-16 rounded-lg bg-gradient-to-t from-accent/20 to-accent/5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
