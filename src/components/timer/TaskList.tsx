'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Circle, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { useTimerStore } from '@/store/useTimerStore';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export function TaskList() {
  const { tasks, currentTaskId, addTask, toggleTask, deleteTask, setCurrentTask } = useTimerStore();
  const [newTask, setNewTask] = useState('');
  const [expanded, setExpanded] = useState(true);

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
    <div className="w-full">
      <button
        onClick={() => setExpanded((v) => !v)}
        className="flex items-center justify-between w-full mb-3 group cursor-pointer"
      >
        <span className="text-sm font-semibold text-[var(--app-text)]">
          Tasks {pending.length > 0 && <span className="text-[var(--app-text-muted)] font-normal">({pending.length})</span>}
        </span>
        {expanded ? <ChevronUp size={14} className="text-[var(--app-text-muted)]" /> : <ChevronDown size={14} className="text-[var(--app-text-muted)]" />}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Add task form */}
            <form onSubmit={handleAdd} className="flex gap-2 mb-3">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Add a task..."
                className="flex-1 text-sm px-3 py-2 rounded-[var(--radius-md)] bg-[var(--app-surface-2)] border border-[var(--app-border)] text-[var(--app-text)] placeholder:text-[var(--app-text-subtle)] focus:outline-none focus:border-[var(--app-accent)] transition-colors"
              />
              <Button type="submit" variant="soft" size="sm" className="px-2.5">
                <Plus size={16} />
              </Button>
            </form>

            {/* Task list */}
            <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
              <AnimatePresence mode="popLayout">
                {pending.map((task) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    className={cn(
                      'flex items-start gap-2.5 p-2.5 rounded-[var(--radius-md)] group cursor-pointer transition-colors',
                      currentTaskId === task.id
                        ? 'bg-[var(--app-accent-muted)] border border-[var(--app-border-strong)]'
                        : 'hover:bg-[var(--app-surface-2)] border border-transparent'
                    )}
                    onClick={() => setCurrentTask(currentTaskId === task.id ? null : task.id)}
                  >
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleTask(task.id); }}
                      className="mt-0.5 text-[var(--app-text-subtle)] hover:text-[var(--app-accent)] transition-colors flex-shrink-0"
                    >
                      <Circle size={15} />
                    </button>
                    <span className="flex-1 text-sm text-[var(--app-text)] leading-snug">{task.text}</span>
                    {task.pomodorosCompleted > 0 && (
                      <span className="text-[10px] text-[var(--app-text-muted)] self-center">
                        🍅 {task.pomodorosCompleted}/{task.pomodorosPlanned}
                      </span>
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
                      className="opacity-0 group-hover:opacity-100 text-[var(--app-text-subtle)] hover:text-red-400 transition-all flex-shrink-0"
                    >
                      <Trash2 size={13} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>

              {done.length > 0 && (
                <>
                  <div className="text-[10px] text-[var(--app-text-subtle)] uppercase tracking-wider px-1 pt-2 pb-1">
                    Completed
                  </div>
                  {done.map((task) => (
                    <div key={task.id} className="flex items-start gap-2.5 p-2.5 rounded-[var(--radius-md)] opacity-50">
                      <CheckCircle2 size={15} className="mt-0.5 text-[var(--app-accent)] flex-shrink-0" />
                      <span className="flex-1 text-sm text-[var(--app-text-muted)] line-through">{task.text}</span>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-[var(--app-text-subtle)] hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </>
              )}

              {tasks.length === 0 && (
                <p className="text-center text-sm text-[var(--app-text-subtle)] py-4">
                  No tasks yet — add one above
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
