"use client";

import { useCallback, useState } from "react";
import type { Question } from "@/types";

export function useTestSession(questions: Question[]) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  const setAnswer = useCallback((questionId: number, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  }, []);

  const goToQuestion = useCallback(
    (index: number) => {
      if (index >= 0 && index < totalQuestions) {
        setCurrentIndex(index);
      }
    },
    [totalQuestions]
  );

  const goNext = useCallback(() => {
    goToQuestion(currentIndex + 1);
  }, [currentIndex, goToQuestion]);

  const goPrevious = useCallback(() => {
    goToQuestion(currentIndex - 1);
  }, [currentIndex, goToQuestion]);

  const answeredCount = Object.keys(answers).length;
  const isFirstQuestion = currentIndex === 0;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  return {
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
  };
}
