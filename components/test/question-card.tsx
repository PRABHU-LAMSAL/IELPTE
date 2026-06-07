"use client";

import { cn } from "@/lib/utils";
import type { Question } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  selectedAnswer?: string;
  onSelectAnswer: (optionId: string) => void;
}

export function QuestionCard({
  question,
  questionNumber,
  selectedAnswer,
  onSelectAnswer,
}: QuestionCardProps) {
  return (
    <Card className="border-border/60 shadow-card">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-xs font-bold text-white">
            {questionNumber}
          </span>
          <CardTitle className="text-base font-semibold">
            Question {questionNumber}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-relaxed text-foreground">
          {question.questionText}
        </p>

        <div className="space-y-2">
          {question.options.map((option) => {
            const isSelected = selectedAnswer === option.id;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectAnswer(option.id)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm transition-all",
                  isSelected
                    ? "border-accent bg-accent/5 ring-1 ring-accent"
                    : "border-border hover:border-accent/40 hover:bg-muted/30"
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                    isSelected
                      ? "bg-accent text-white"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {option.label}
                </span>
                <span className="pt-0.5 leading-relaxed">{option.text}</span>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
