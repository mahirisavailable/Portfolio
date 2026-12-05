import { ArrowUp, Code2, Github } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-primary)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
            Designed &amp; built by Mahir Ahmed.
          </p>
          <p className="font-mono-tech text-xs text-[var(--text-muted)]">
            Built with curiosity and passion. &copy; {currentYear}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="https://github.com/mahirisavailable"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mahir Ahmed on GitHub"
            className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2 font-mono-tech text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href="https://codeforces.com/profile/mahirisbusy"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mahir Ahmed on Codeforces"
            className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2 font-mono-tech text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]"
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>Codeforces</span>
          </a>

          <a
            href="#hero"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2 font-mono-tech text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
