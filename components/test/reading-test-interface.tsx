"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  StickyNote,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Timer } from "@/components/test/timer";
import { TestNavigation } from "@/components/test/test-navigation";
import { QuestionCard } from "@/components/test/question-card";
import { useCountdown } from "@/hooks/use-countdown";
import { useTestSession } from "@/hooks/use-test-session";
import {
  readingPassages,
  readingQuestions,
  readingTestMeta,
} from "@/data/questions";

const TOTAL_SECONDS = readingTestMeta.durationMinutes * 60;

export function ReadingTestInterface() {
  const router = useRouter();
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  const { secondsLeft, progress } = useCountdown({
    initialSeconds: TOTAL_SECONDS,
  });

  const {
    currentIndex,
    currentQuestion,
    totalQuestions,
    answers,
    answeredCount,
    isFirstQuestion,
    isLastQuestion,
    setAnswer,
    goToQuestion,
    goNext,
    goPrevious,
  } = useTestSession(readingQuestions);

  const passage =
    readingPassages.find((p) => p.id === currentQuestion.passageId) ??
    readingPassages[0];

  const handleSubmit = () => {
    router.push("/results/reading-01");
  };

  return (
    <div className="flex h-screen flex-col bg-slate-100">
      {/* Top header */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b bg-white px-4 shadow-sm">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-navy">
            {readingTestMeta.title}
          </p>
          <p className="text-xs text-muted-foreground">
            Question {currentIndex + 1} of {totalQuestions} · {answeredCount}{" "}
            answered
          </p>
        </div>

        <Timer
          secondsLeft={secondsLeft}
          totalSeconds={TOTAL_SECONDS}
          progress={progress}
        />

        <div className="flex flex-1 items-center justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            className="hidden sm:flex"
            onClick={() => {}}
          >
            <Flag className="h-4 w-4" />
            Flag
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => setShowSubmitConfirm(true)}
          >
            <Send className="h-4 w-4" />
            Submit Test
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar — question navigator */}
        <div className="hidden w-52 shrink-0 md:block lg:w-56">
          <TestNavigation
            totalQuestions={totalQuestions}
            currentIndex={currentIndex}
            answers={answers}
            onNavigate={goToQuestion}
          />
        </div>

        {/* Main content */}
        <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
          {/* Reading passage */}
          <div className="flex flex-1 flex-col border-r bg-white lg:max-w-[50%]">
            <div className="border-b bg-muted/30 px-5 py-3">
              <h2 className="text-sm font-semibold text-navy">
                {passage.title}
              </h2>
              <p className="text-xs text-muted-foreground">Reading Passage</p>
            </div>
            <ScrollArea className="flex-1">
              <div className="space-y-4 p-5 text-sm leading-relaxed text-foreground">
                {passage.content.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Question area */}
          <div className="flex flex-1 flex-col overflow-hidden bg-slate-50">
            <ScrollArea className="flex-1 p-4 lg:p-5">
              <QuestionCard
                question={currentQuestion}
                questionNumber={currentIndex + 1}
                selectedAnswer={answers[currentQuestion.id]}
                onSelectAnswer={(optionId) =>
                  setAnswer(currentQuestion.id, optionId)
                }
              />
            </ScrollArea>

            {/* Navigation footer */}
            <div className="flex items-center justify-between border-t bg-white px-4 py-3">
              <Button
                variant="outline"
                size="sm"
                onClick={goPrevious}
                disabled={isFirstQuestion}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>

              {/* Mobile question pills */}
              <div className="flex gap-1 overflow-x-auto md:hidden">
                {Array.from({ length: totalQuestions }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goToQuestion(i)}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${
                      i === currentIndex
                        ? "bg-accent text-white"
                        : answers[i + 1]
                          ? "bg-navy/20 text-navy"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              {isLastQuestion ? (
                <Button
                  variant="navy"
                  size="sm"
                  onClick={() => setShowSubmitConfirm(true)}
                >
                  Submit Test
                </Button>
              ) : (
                <Button variant="navy" size="sm" onClick={goNext}>
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Right panel — notes */}
          <div className="hidden w-56 shrink-0 flex-col border-l bg-white xl:flex">
            <div className="flex items-center gap-2 border-b px-4 py-3">
              <StickyNote className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-semibold">Notes</p>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <textarea
                className="flex-1 resize-none rounded-lg border border-border bg-muted/20 p-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Write your notes here... (placeholder — not saved)"
                readOnly={false}
              />
              <p className="mt-2 text-[10px] text-muted-foreground">
                Notes are for practice only and will not be saved.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Submit confirmation modal */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-card">
            <h3 className="text-lg font-semibold text-navy">Submit Test?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              You have answered {answeredCount} of {totalQuestions} questions.
              {answeredCount < totalQuestions &&
                ` ${totalQuestions - answeredCount} questions are still unanswered.`}
            </p>
            <Separator className="my-4" />
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setShowSubmitConfirm(false)}
              >
                Continue Test
              </Button>
              <Button variant="navy" onClick={handleSubmit}>
                Submit & View Results
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
