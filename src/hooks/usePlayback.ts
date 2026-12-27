import { useCallback, useEffect, useState } from 'react';

export const MIN_SPEED = 1;
export const MAX_SPEED = 100;
export const DEFAULT_SPEED = 60;

/**
 * Converts a 1..100 speed slider value into a delay in milliseconds.
 * Using a curved scale feels natural at both slow (learning) and fast speeds.
 */
export function speedToDelayMs(speed: number): number {
  const clamped = Math.min(MAX_SPEED, Math.max(MIN_SPEED, speed));
  const normalized = (MAX_SPEED - clamped) / (MAX_SPEED - MIN_SPEED);
  return Math.round(16 + Math.pow(normalized, 2.2) * 850);
}

interface UsePlaybackResult {
  stepIndex: number;
  isPlaying: boolean;
  speed: number;
  delayMs: number;
  isAtStart: boolean;
  isAtEnd: boolean;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  stepForward: () => void;
  stepBack: () => void;
  reset: () => void;
  setSpeed: (speed: number) => void;
  seek: (index: number) => void;
}

/**
 * Playback engine that steps through any list of recorded SortSteps.
 * It knows nothing about sorting algorithms — only totalSteps and timing.
 */
export function usePlayback(
  totalSteps: number,
  initialSpeed = DEFAULT_SPEED
): UsePlaybackResult {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeedState] = useState(initialSpeed);

  const lastIndex = Math.max(totalSteps - 1, 0);
  const safeIndex = Math.min(stepIndex, lastIndex);
  const delayMs = speedToDelayMs(speed);

  // Stop automatically when we reach the final step
  useEffect(() => {
    if (!isPlaying) return;

    if (safeIndex >= lastIndex) {
      setIsPlaying(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, lastIndex));
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, safeIndex, lastIndex, delayMs]);

  const play = useCallback(() => {
    if (lastIndex === 0) return;
    // Pressing Play at the end replays smoothly from step 0
    setStepIndex((prev) => (prev >= lastIndex ? 0 : prev));
    setIsPlaying(true);
  }, [lastIndex]);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const stepForward = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(prev + 1, lastIndex));
  }, [lastIndex]);

  const stepBack = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(0);
  }, []);

  const setSpeed = useCallback((nextSpeed: number) => {
    setSpeedState(nextSpeed);
  }, []);

  const seek = useCallback(
    (index: number) => {
      setIsPlaying(false);
      setStepIndex(Math.min(Math.max(index, 0), lastIndex));
    },
    [lastIndex]
  );

  return {
    stepIndex: safeIndex,
    isPlaying,
    speed,
    delayMs,
    isAtStart: safeIndex === 0,
    isAtEnd: safeIndex >= lastIndex,
    play,
    pause,
    togglePlay,
    stepForward,
    stepBack,
    reset,
    setSpeed,
    seek,
  };
}
