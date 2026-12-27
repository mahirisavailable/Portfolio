import { m, useReducedMotion } from "framer-motion";
import { PROFILE } from "../data/profile";

export default function TechStack() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="stack"
      className="border-b border-[var(--border)] bg-[var(--bg-secondary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-10 flex items-center gap-3 font-mono-tech text-xs tracking-[0.18em] text-[var(--accent-ink)] uppercase">
            <span>/* TECH STACK */</span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            What powers the builds
          </h2>

          <div className="mt-10 divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
            {PROFILE.techStack.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 gap-3 px-6 py-4 sm:px-8 sm:py-5 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-4">
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5 md:col-span-8">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-1.5 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-ink)]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-[var(--accent)]"
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}
