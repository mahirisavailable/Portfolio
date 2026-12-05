import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      aria-pressed={!isDark}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="group inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--text-primary)]"
    >
      {isDark ? (
        <Sun className="h-4 w-4 transition-transform duration-200 group-hover:rotate-45" />
      ) : (
        <Moon className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-12" />
      )}
    </button>
  );
}
