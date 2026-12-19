import { m, useReducedMotion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';
  const prefersReducedMotion = useReducedMotion();

  return (
    <button
      type="button"
      role="switch"
      onClick={onToggle}
      aria-checked={!isDark}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="group relative inline-flex h-8 w-[60px] shrink-0 items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-1 transition-all duration-200 hover:border-[var(--accent-ink)] hover:shadow-[0_0_16px_-2px_var(--accent-soft)]"
    >
      <m.span
        initial={false}
        animate={{ x: isDark ? 0 : 26 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 420, damping: 28 }
        }
        className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-on-fill)]"
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </m.span>
    </button>
  );
}
