import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "../data/profile";
import BrandIcon from "./BrandIcon";

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is restricted
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-[var(--border)] bg-[var(--bg-secondary)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-10 flex items-center gap-3 font-mono-tech text-xs tracking-[0.18em] text-[var(--accent-ink)] uppercase">
            <span>/* CONTACT */</span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl leading-[1.08] font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
                Have something interesting in mind?
              </h2>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                I'm always interested in discussing algorithms, programming,
                project development, and interesting ideas. Feel free to reach
                out.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group inline-flex items-center gap-2.5 border border-transparent bg-[var(--accent)] px-7 py-4 font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-on-fill)] uppercase transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="hover-glow-btn inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-4 font-mono-tech text-xs text-[var(--text-primary)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--accent-ink)]" />
                      <span>Copied {PROFILE.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[var(--text-muted)]" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Directory */}
            <div className="lg:col-span-5">
              <div className="border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="border-b border-[var(--border)] px-5 py-3 font-mono-tech text-[11px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  Elsewhere Online
                </div>
                <ul className="divide-y divide-[var(--border)]" role="list">
                  {PROFILE.socials.map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover-glow-block group relative flex items-center justify-between px-5 py-3.5"
                      >
                        <div>
                          <span className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-ink)]">
                            <BrandIcon
                              name={social.name}
                              className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--accent-ink)]"
                            />
                            <span>{social.name}</span>
                          </span>
                          <span className="font-mono-tech text-[11px] text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--accent-ink)]/85">
                            {social.handle}
                          </span>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-ink)]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
