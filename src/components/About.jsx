import { m, useReducedMotion } from "framer-motion";
import { PROFILE } from "../data/profile";

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-b border-[var(--border)] bg-[var(--bg-secondary)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-10 flex items-center gap-3 font-mono-tech text-xs tracking-[0.18em] text-[var(--accent-ink)] uppercase">
            <span>/* INTRO */</span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            A little about me
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)] sm:text-lg">
            Balancing university coursework, competitive programming, and hands-on side projects.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Narrative */}
            <div className="space-y-6 lg:col-span-7">
              <p className="text-base leading-relaxed text-[var(--text-primary)] sm:text-lg">
                {PROFILE.aboutIntro}
              </p>
              <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {PROFILE.aboutNarrative}
              </p>
            </div>

            {/* Right Column: Compact Facts Table */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="border-b border-[var(--border)] px-5 py-3 font-mono-tech text-[11px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  Profile Snapshot
                </div>
                <dl className="divide-y divide-[var(--border)]">
                  {PROFILE.aboutFacts.map((fact) => (
                    <div key={fact.label} className="px-5 py-3">
                      <dt className="font-mono-tech text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                        {fact.label}
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium text-[var(--text-primary)] sm:text-base">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
