"use client";

import { Clock, AlertTriangle } from "lucide-react";
import { cn, formatTime } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

interface TimerProps {
  secondsLeft: number;
  totalSeconds: number;
  progress: number;
  className?: string;
}

export function Timer({
  secondsLeft,
  totalSeconds,
  progress,
  className,
}: TimerProps) {
  const isLow = secondsLeft <= 300;
  const isCritical = secondsLeft <= 60;

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "flex items-center gap-2 rounded-lg border px-3 py-1.5",
          isCritical
            ? "border-danger/30 bg-danger-light"
            : isLow
              ? "border-warning/30 bg-warning-light"
              : "border-border bg-muted/50"
        )}
      >
        {isCritical ? (
          <AlertTriangle className="h-4 w-4 text-danger" />
        ) : (
          <Clock
            className={cn(
              "h-4 w-4",
              isLow ? "text-warning" : "text-muted-foreground"
            )}
          />
        )}
        <span
          className={cn(
            "font-mono text-sm font-semibold tabular-nums",
            isCritical && "animate-pulse-soft",
            isCritical
              ? "text-danger"
              : isLow
                ? "text-amber-700"
                : "text-foreground"
          )}
        >
          {formatTime(secondsLeft)}
        </span>
        <span className="text-xs text-muted-foreground">
          / {formatTime(totalSeconds)}
        </span>
      </div>

      <div className="hidden w-24 sm:block">
        <Progress
          value={progress}
          className={cn("h-1.5", isCritical && "[&>div]:bg-danger")}
        />
      </div>
    </div>
  );
}
