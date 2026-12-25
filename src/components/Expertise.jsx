import { m, useReducedMotion } from "framer-motion";
import { Binary, Cpu, Gamepad2, Terminal } from "lucide-react";
import { PROFILE } from "../data/profile";

const ICONS = {
  "01": Terminal,
  "02": Binary,
  "03": Gamepad2,
  "04": Cpu,
};

export default function Expertise() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="expertise"
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg-primary)] py-20 sm:py-28"
    >
      {/* Subtle grid backdrop fading into the section edges */}
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-75"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 58%, #000 45%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 50% 58%, #000 45%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-10 flex items-center gap-3 font-mono-tech text-xs tracking-[0.18em] text-[var(--accent-ink)] uppercase">
            <span>/* INTERESTS */</span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Where I spend my time
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)] sm:text-lg">
            From optimizing time complexity on online judges to shipping playable prototypes.
          </p>

          {/* Single-row vertical card showcase */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {PROFILE.expertise.map((item, idx) => {
              const Icon = ICONS[item.number] || Terminal;
              return (
                <m.article
                  key={item.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="expertise-card group flex h-full flex-col items-center rounded-2xl px-6 py-10 text-center"
                >
                  <div className="expertise-card-icon relative z-10 mb-7 flex h-14 w-14 items-center justify-center rounded-xl">
                    <Icon
                      aria-hidden="true"
                      className="h-6 w-6 text-[var(--text-secondary)] transition-colors duration-300 group-hover:text-[var(--accent-ink)]"
                    />
                  </div>

                  <h3 className="relative z-10 font-display text-lg font-semibold leading-snug tracking-tight text-[var(--text-primary)] lg:min-h-[3.1rem]">
                    {item.title}
                  </h3>

                  <p className="relative z-10 mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </m.article>
              );
            })}
          </div>
        </m.div>
      </div>
    </section>
  );
}
