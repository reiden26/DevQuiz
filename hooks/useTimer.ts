'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

interface UseTimerOptions {
  initialTime: number;
  onTimeout?: () => void;
  onTick?: (timeLeft: number) => void;
  autoStart?: boolean;
}

interface UseTimerReturn {
  timeLeft: number;
  isRunning: boolean;
  progress: number;
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: (newTime?: number) => void;
}

export function useTimer({
  initialTime,
  onTimeout,
  onTick,
  autoStart = true,
}: UseTimerOptions): UseTimerReturn {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(autoStart);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    setTimeLeft(initialTime);
  }, [initialTime]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          const newTime = prev - 1;
          onTick?.(newTime);

          if (newTime <= 0) {
            clearTimer();
            setIsRunning(false);
            onTimeout?.();
            return 0;
          }
          return newTime;
        });
      }, 1000);
    }

    return clearTimer;
  }, [isRunning, onTimeout, onTick, clearTimer]);

  const start = useCallback(() => {
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const resume = useCallback(() => {
    if (timeLeft > 0) {
      setIsRunning(true);
    }
  }, [timeLeft]);

  const reset = useCallback(
    (newTime?: number) => {
      clearTimer();
      setTimeLeft(newTime ?? initialTime);
      setIsRunning(false);
      if (autoStart) {
        setTimeout(() => setIsRunning(true), 0);
      }
    },
    [initialTime, autoStart, clearTimer]
  );

  const progress = initialTime > 0 ? (timeLeft / initialTime) * 100 : 0;

  return {
    timeLeft,
    isRunning,
    progress,
    start,
    pause,
    resume,
    reset,
  };
}
