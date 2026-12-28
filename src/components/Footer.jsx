import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';

const SOURCE_REPO_URL = 'https://github.com/mahirisavailable/Portfolio';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="overflow-hidden bg-[var(--bg-secondary)] pt-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 pb-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="space-y-1">
          <p className="font-mono-tech text-xs text-[var(--text-secondary)]">
            Designed &amp; built by {' '}
            <span className="font-display text-sm inline-flex items-center gap-1.5 font-semibold tracking-wider text-[var(--text-primary)] uppercase">
              {PROFILE.wordmark}
            </span>
          </p>
          <p className="font-mono-tech text-xs text-[var(--text-secondary)]">
            with curiosity &amp; passion. &copy; {currentYear}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#hero"
            onClick={scrollToTop}
            className="hover-glow-btn group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 font-mono-tech text-xs text-[var(--text-primary)] sm:min-h-0"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none -mb-[0.14em] select-none px-2 text-center font-display text-[clamp(2.75rem,11.5vw,9.5rem)] leading-[0.8] font-bold tracking-[-0.03em] whitespace-nowrap text-[var(--text-primary)] opacity-[0.05]"
      >
        {PROFILE.wordmark}
      </div>
    </footer>
  );
}
