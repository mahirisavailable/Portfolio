import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Github } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-[var(--border)] bg-[var(--bg-primary)]"
    >
      {/* Background architectural grid & restrained reference-inspired green ambient glow */}
      <div aria-hidden="true" className="bg-editorial-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="ambient-radial-tr pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="ambient-radial-bl pointer-events-none absolute inset-0" />

      {/* Ultra-subtle typographic backdrop inspired by reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      >
        <span className="font-display text-[22vw] font-bold tracking-tighter text-[var(--text-primary)] opacity-[0.025] sm:text-[18vw]">
          code
        </span>
      </div>

      {/* Minimal restrained syntax glyphs inspired by reference */}
      <div
        aria-hidden="true"
        className="font-mono-tech pointer-events-none absolute inset-0 hidden select-none lg:block"
      >
        <span className="absolute top-[18%] left-[12%] -rotate-12 text-5xl font-bold text-[var(--text-primary)] opacity-[0.06]">
          {'{'}
        </span>
        <span className="absolute top-[20%] right-[14%] rotate-12 text-5xl font-bold text-[var(--text-primary)] opacity-[0.06]">
          #
        </span>
        <span className="absolute bottom-[22%] left-[22%] rotate-12 text-4xl font-bold text-[var(--text-primary)] opacity-[0.06]">
          /
        </span>
        <span className="absolute right-[16%] bottom-[20%] -rotate-6 text-5xl font-bold text-[var(--text-primary)] opacity-[0.06]">
          {'>'}
        </span>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          {/* Eyebrow Label + Learning Status */}
          <motion.div
            {...fadeUp(0.05)}
            className="mb-8 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <span className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-tech text-[11px] font-medium tracking-[0.16em] text-[var(--accent-ink)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {PROFILE.heroLabel}
            </span>

            <span className="inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--text-muted)]">
              <span className="hidden h-px w-5 bg-[var(--border-strong)] sm:inline-block" />
              {PROFILE.learningStatus}
            </span>
          </motion.div>

          {/* Editorial Display Heading */}
          <motion.h1
            {...fadeUp(0.12)}
            className="font-display text-4xl leading-[1.02] font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
          >
            <span className="block">{PROFILE.heroHeadlineLine1}</span>
            <span className="mt-1 block text-[var(--accent-ink)]">
              {PROFILE.heroHeadlineLine2}
            </span>
          </motion.h1>

          {/* Introduction */}
          <motion.p
            {...fadeUp(0.2)}
            className="mt-7 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg md:text-xl"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* Primary & Secondary CTAs + Quick Profiles */}
          <motion.div
            {...fadeUp(0.28)}
            className="mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 bg-[var(--accent)] px-6 py-3.5 font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-on-fill)] uppercase transition-all hover:bg-[var(--accent-hover)]"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-6 py-3.5 font-mono-tech text-xs font-medium tracking-wider text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]"
            >
              <span>Get In Touch</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href="https://github.com/mahirisavailable"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mahir Ahmed on GitHub"
                className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-3.5 font-mono-tech text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--text-primary)]"
              >
                <Github className="h-4 w-4" />
                <span className="hidden sm:inline">GitHub</span>
              </a>

              <a
                href="https://codeforces.com/profile/mahirisbusy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mahir Ahmed on Codeforces"
                className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-3.5 font-mono-tech text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--text-primary)]"
              >
                <Code2 className="h-4 w-4" />
                <span className="hidden sm:inline">Codeforces</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Minimal Bottom Telemetry Strip */}
      <div className="relative z-10 border-t border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-secondary)_75%,transparent)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 font-mono-tech text-[11px] text-[var(--text-muted)] sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>{PROFILE.locationLabel}</span>
            <span className="hidden text-[var(--border-strong)] sm:inline">/</span>
            <span className="hidden sm:inline">{PROFILE.universityShort} CSE</span>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-ink)]"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
