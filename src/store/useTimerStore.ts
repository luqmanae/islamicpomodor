'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TimerMode, TimerStatus, Task, UserStats, FocusSession } from '@/types';
import { nanoid } from '@/lib/utils';

interface TimerState {
  mode: TimerMode;
  status: TimerStatus;
  secondsLeft: number;
  sessionCount: number;
  currentTaskId: string | null;
  tasks: Task[];
  stats: UserStats;

  setMode: (mode: TimerMode) => void;
  setStatus: (status: TimerStatus) => void;
  setSecondsLeft: (s: number) => void;
  tick: () => void;
  incrementSession: () => void;
  addTask: (text: string, pomodorosPlanned?: number) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  setCurrentTask: (id: string | null) => void;
  completeSession: (duration: number) => void;
  resetTimer: (seconds: number) => void;
}

const today = () => new Date().toISOString().slice(0, 10);

const defaultStats: UserStats = {
  totalSessions: 0,
  totalFocusMinutes: 0,
  currentStreak: 0,
  longestStreak: 0,
  todaySessions: 0,
  todayMinutes: 0,
  sessions: [],
};

export const useTimerStore = create<TimerState>()(
  persist(
    (set, get) => ({
      mode: 'focus',
      status: 'idle',
      secondsLeft: 25 * 60,
      sessionCount: 0,
      currentTaskId: null,
      tasks: [],
      stats: defaultStats,

      setMode: (mode) => set({ mode }),
      setStatus: (status) => set({ status }),
      setSecondsLeft: (secondsLeft) => set({ secondsLeft }),
      tick: () => set((s) => ({ secondsLeft: Math.max(0, s.secondsLeft - 1) })),
      incrementSession: () => set((s) => ({ sessionCount: s.sessionCount + 1 })),

      addTask: (text, pomodorosPlanned = 1) =>
        set((s) => ({
          tasks: [
            ...s.tasks,
            {
              id: nanoid(),
              text,
              completed: false,
              pomodorosPlanned,
              pomodorosCompleted: 0,
              createdAt: Date.now(),
            },
          ],
        })),

      toggleTask: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
        })),

      deleteTask: (id) =>
        set((s) => ({
          tasks: s.tasks.filter((t) => t.id !== id),
          currentTaskId: s.currentTaskId === id ? null : s.currentTaskId,
        })),

      setCurrentTask: (currentTaskId) => set({ currentTaskId }),

      completeSession: (duration) =>
        set((s) => {
          const d = today();
          const session: FocusSession = {
            id: nanoid(),
            date: d,
            duration,
            completed: true,
            taskId: s.currentTaskId ?? undefined,
          };
          const prevStats = s.stats;
          const isNewDay = prevStats.sessions.length === 0 ||
            prevStats.sessions[prevStats.sessions.length - 1]?.date !== d;

          const todaySessions = isNewDay ? 1 : prevStats.todaySessions + 1;
          const todayMinutes = isNewDay ? duration : prevStats.todayMinutes + duration;
          const currentStreak = isNewDay
            ? prevStats.currentStreak + 1
            : prevStats.currentStreak;

          const tasks = s.currentTaskId
            ? s.tasks.map((t) =>
                t.id === s.currentTaskId
                  ? { ...t, pomodorosCompleted: t.pomodorosCompleted + 1 }
                  : t
              )
            : s.tasks;

          return {
            tasks,
            stats: {
              ...prevStats,
              totalSessions: prevStats.totalSessions + 1,
              totalFocusMinutes: prevStats.totalFocusMinutes + duration,
              todaySessions,
              todayMinutes,
              currentStreak,
              longestStreak: Math.max(prevStats.longestStreak, currentStreak),
              sessions: [...prevStats.sessions, session].slice(-500),
            },
          };
        }),

      resetTimer: (seconds) =>
        set({ secondsLeft: seconds, status: 'idle' }),
    }),
    {
      name: 'fb-timer',
      partialize: (s) => ({ tasks: s.tasks, stats: s.stats, sessionCount: s.sessionCount }),
    }
  )
);
