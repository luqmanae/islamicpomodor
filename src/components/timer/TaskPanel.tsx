'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Circle, CheckCircle2, Trash2 } from 'lucide-react';
import { useTimerStore } from '@/store/useTimerStore';
import { cn } from '@/lib/utils';

interface TaskPanelProps {
  open: boolean;
  onClose: () => void;
}

export function TaskPanel({ open, onClose }: TaskPanelProps) {
  const { tasks, currentTaskId, addTask, toggleTask, deleteTask, setCurrentTask } = useTimerStore();
  const [newTask, setNewTask] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const text = newTask.trim();
    if (!text) return;
    addTask(text);
    setNewTask('');
  };

  const pending = tasks.filter((t) => !t.completed);
  const done = tasks.filter((t) => t.completed);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-72 flex flex-col"
            style={{
              background: 'var(--app-surface)',
              borderLeft: '1px solid var(--app-border)',
            }}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--app-border)]">
              <span className="text-sm font-semibold text-[var(--app-text)]">Tasks</span>
              <button onClick={onClose} className="text-[var(--app-text-subtle)] hover:text-[var(--app-text)] cursor-pointer transition-colors">
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1">
              {pending.map((task) => (
                <div
                  key={task.id}
                  onClick={() => setCurrentTask(currentTaskId === task.id ? null : task.id)}
                  className={cn(
                    'flex items-start gap-2.5 p-2.5 rounded-xl group cursor-pointer transition-colors',
                    currentTaskId === task.id
                      ? 'bg-[var(--app-accent-muted)]'
                      : 'hover:bg-[var(--app-surface-2)]'
                  )}
                >
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleTask(task.id); }}
                    className="mt-0.5 text-[var(--app-text-subtle)] hover:text-[var(--app-accent)] transition-colors"
                  >
                    <Circle size={14} />
                  </button>
                  <span className="flex-1 text-sm text-[var(--app-text)] leading-snug">{task.text}</span>
                  {task.pomodorosCompleted > 0 && (
                    <span className="text-[10px] text-[var(--app-text-subtle)] self-center">
                      {task.pomodorosCompleted}🍅
                    </span>
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
                    className="opacity-0 group-hover:opacity-100 text-[var(--app-text-subtle)] hover:text-red-400 transition-all"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}

              {done.length > 0 && (
                <div className="pt-3">
                  <p className="text-[10px] uppercase tracking-widest text-[var(--app-text-subtle)] px-2.5 mb-1">Done</p>
                  {done.map((task) => (
                    <div key={task.id} className="flex items-start gap-2.5 p-2.5 opacity-40">
                      <CheckCircle2 size={14} className="mt-0.5 text-[var(--app-accent)]" />
                      <span className="flex-1 text-sm text-[var(--app-text)] line-through">{task.text}</span>
                      <button onClick={() => deleteTask(task.id)} className="text-[var(--app-text-subtle)] hover:text-red-400 transition-colors">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {tasks.length === 0 && (
                <p className="text-center text-sm text-[var(--app-text-subtle)] pt-8">No tasks yet</p>
              )}
            </div>

            <form onSubmit={handleAdd} className="px-4 py-3 border-t border-[var(--app-border)]">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Add task..."
                  className="flex-1 text-sm px-3 py-2 rounded-lg bg-[var(--app-surface-2)] border border-[var(--app-border)] text-[var(--app-text)] placeholder:text-[var(--app-text-subtle)] focus:outline-none focus:border-[var(--app-accent)] transition-colors"
                />
                <button
                  type="submit"
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-[var(--app-accent-muted)] text-[var(--app-accent)] hover:bg-[var(--app-accent)] hover:text-[var(--app-accent-fg)] transition-all cursor-pointer"
                >
                  <Plus size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
