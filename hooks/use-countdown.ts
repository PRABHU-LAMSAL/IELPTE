"use client";

import { useCallback, useEffect, useState } from "react";

interface UseCountdownOptions {
  initialSeconds: number;
  onExpire?: () => void;
  autoStart?: boolean;
}

export function useCountdown({
  initialSeconds,
  onExpire,
  autoStart = true,
}: UseCountdownOptions) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);

  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          onExpire?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, secondsLeft, onExpire]);

  const pause = useCallback(() => setIsRunning(false), []);
  const resume = useCallback(() => setIsRunning(true), []);
  const reset = useCallback(
    (seconds?: number) => {
      setSecondsLeft(seconds ?? initialSeconds);
      setIsRunning(autoStart);
    },
    [initialSeconds, autoStart]
  );

  const progress = ((initialSeconds - secondsLeft) / initialSeconds) * 100;

  return {
    secondsLeft,
    isRunning,
    isExpired: secondsLeft <= 0,
    progress,
    pause,
    resume,
    reset,
  };
}
