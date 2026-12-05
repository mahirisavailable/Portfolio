import { motion, useReducedMotion } from 'framer-motion';
import { Binary, Cpu, Gamepad2, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';

const ICONS = {
  '01': Terminal,
  '02': Binary,
  '03': Gamepad2,
  '04': Cpu,
};

export default function Expertise() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="expertise" className="border-b border-[var(--border)] bg-[var(--bg-primary)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-10 flex items-center gap-3 font-mono-tech text-xs tracking-[0.18em] text-[var(--accent-ink)] uppercase">
            <span>02 // WHAT I DO</span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Where I spend my time.
            </h2>
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              Problem-solving, systems thinking, and learning through deliberate implementation.
            </p>
          </div>

          {/* 2x2 Hairline Editorial Grid */}
          <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
            {PROFILE.expertise.map((item, idx) => {
              const Icon = ICONS[item.number] || Terminal;
              return (
                <motion.article
                  key={item.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group relative flex flex-col justify-between bg-[var(--bg-card)] p-7 transition-colors duration-200 hover:bg-[var(--bg-elevated)] sm:p-9"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--accent-ink)]">
                        {item.number}
                      </span>
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5 text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--accent-ink)]"
                      />
                    </div>

                    <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[var(--border)] pt-4">
                    <span className="font-mono-tech text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                      {item.tag}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)] transition-colors duration-200 group-hover:bg-[var(--accent)]"
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
