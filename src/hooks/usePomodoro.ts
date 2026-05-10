'use client';
import { useEffect, useRef, useCallback } from 'react';
import { useTimerStore } from '@/store/useTimerStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { soundManager } from '@/lib/soundManager';

export function usePomodoro() {
  const {
    mode, status, secondsLeft, sessionCount,
    setMode, setStatus, setSecondsLeft, tick,
    incrementSession, completeSession, resetTimer,
  } = useTimerStore();
  const { timer } = useSettingsStore();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getDuration = useCallback((m: typeof mode) => {
    if (m === 'focus') return timer.focusDuration * 60;
    if (m === 'shortBreak') return timer.shortBreakDuration * 60;
    return timer.longBreakDuration * 60;
  }, [timer]);

  const switchMode = useCallback((newMode: typeof mode) => {
    soundManager?.resume();
    setMode(newMode);
    resetTimer(getDuration(newMode));
  }, [setMode, resetTimer, getDuration]);

  const start = useCallback(() => {
    soundManager?.play('start');
    setStatus('running');
  }, [setStatus]);

  const pause = useCallback(() => {
    setStatus('paused');
  }, [setStatus]);

  const reset = useCallback(() => {
    setStatus('idle');
    resetTimer(getDuration(mode));
  }, [setStatus, resetTimer, getDuration, mode]);

  const skip = useCallback(() => {
    const isLong = (sessionCount + 1) % timer.longBreakInterval === 0;
    if (mode === 'focus') {
      switchMode(isLong ? 'longBreak' : 'shortBreak');
    } else {
      switchMode('focus');
    }
  }, [mode, sessionCount, timer.longBreakInterval, switchMode]);

  useEffect(() => {
    if (status !== 'running') {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      tick();
      if (timer.tickSound) soundManager?.play('tick');
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [status, tick, timer.tickSound]);

  useEffect(() => {
    if (secondsLeft === 0 && status === 'running') {
      soundManager?.play('end');
      if (mode === 'focus') {
        const dur = timer.focusDuration;
        completeSession(dur);
        incrementSession();
        const isLong = (sessionCount + 1) % timer.longBreakInterval === 0;
        const nextMode = isLong ? 'longBreak' : 'shortBreak';
        setMode(nextMode);
        if (timer.autoStartBreaks) {
          resetTimer(getDuration(nextMode));
          setStatus('running');
        } else {
          resetTimer(getDuration(nextMode));
          setStatus('idle');
        }
      } else {
        setMode('focus');
        if (timer.autoStartFocus) {
          resetTimer(getDuration('focus'));
          setStatus('running');
        } else {
          resetTimer(getDuration('focus'));
          setStatus('idle');
        }
      }
    }
  }, [secondsLeft, status, mode]);

  const totalSeconds = getDuration(mode);
  const progress = (totalSeconds - secondsLeft) / totalSeconds;

  return { mode, status, secondsLeft, progress, sessionCount, start, pause, reset, skip, switchMode };
}
