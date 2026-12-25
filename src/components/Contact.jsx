import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, FileText, Mail, X } from "lucide-react";
import { PROFILE } from "../data/profile";
import BrandIcon from "./BrandIcon";

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const downloadLinkRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const openResumeModal = () => {
    lastFocusedRef.current = document.activeElement;
    setResumeOpen(true);
  };

  useEffect(() => {
    if (!resumeOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setResumeOpen(false);
      } else if (e.key === "Tab") {
        const focusables = [downloadLinkRef.current, closeButtonRef.current].filter(Boolean);
        if (focusables.length < 2) {
          e.preventDefault();
          closeButtonRef.current?.focus();
          return;
        }
        const activeIdx = focusables.indexOf(document.activeElement);
        e.preventDefault();
        const nextIdx = e.shiftKey
          ? (activeIdx <= 0 ? focusables.length - 1 : activeIdx - 1)
          : (activeIdx + 1) % focusables.length;
        focusables[nextIdx].focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (lastFocusedRef.current instanceof HTMLElement) {
        lastFocusedRef.current.focus();
        lastFocusedRef.current = null;
      }
    };
  }, [resumeOpen]);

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
                  className="group inline-flex items-center gap-2.5 rounded-lg border border-transparent bg-[var(--accent)] px-7 py-4 font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-on-fill)] uppercase transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="hover-glow-btn inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-4 font-mono-tech text-xs text-[var(--text-primary)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--accent-ink)]" />
                      <span>Email Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[var(--text-muted)]" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={openResumeModal}
                  className="hover-glow-btn group inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-4 font-mono-tech text-xs text-[var(--text-primary)]"
                >
                  <FileText className="h-4 w-4 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-ink)]" />
                  <span>Resume</span>
                </button>
              </div>
            </div>

            {/* Social Directory */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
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

      {/* Resume Lightbox Modal */}
      <AnimatePresence>
        {resumeOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setResumeOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Mahir Ahmed Resume"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <m.div
              initial={
                prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }
              }
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3 sm:px-6">
                <div>
                  <span className="font-mono-tech text-[10px] tracking-widest text-[var(--accent-ink)] uppercase">
                    Curriculum Vitae · PDF
                  </span>
                  <h3 className="mt-0.5 font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
                    Mahir Ahmed — Resume
                  </h3>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    ref={downloadLinkRef}
                    href={PROFILE.resumeUrl}
                    download="Mahir_Ahmed_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-lg border border-transparent bg-[var(--accent)] px-3.5 py-2 font-mono-tech text-xs font-semibold text-[var(--accent-on-fill)] transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setResumeOpen(false)}
                    aria-label="Close resume"
                    className="hover-glow-btn inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="bg-[var(--bg-secondary)] p-2 sm:p-4">
                <object
                  data={`${PROFILE.resumeUrl}#view=FitH`}
                  type="application/pdf"
                  aria-label="Mahir Ahmed Resume PDF"
                  className="h-[75vh] w-full rounded-xl bg-white"
                >
                  <div className="flex h-[75vh] flex-col items-center justify-center gap-4 rounded-xl bg-[var(--bg-card)] p-6 text-center">
                    <FileText className="h-8 w-8 text-[var(--accent-ink)]" />
                    <p className="max-w-sm text-sm text-[var(--text-secondary)]">
                      Inline PDF preview is unavailable in this browser.
                    </p>
                    <a
                      href={PROFILE.resumeUrl}
                      download="Mahir_Ahmed_Resume.pdf"
                      className="inline-flex items-center gap-2 rounded-lg border border-transparent bg-[var(--accent)] px-4 py-2.5 font-mono-tech text-xs font-semibold text-[var(--accent-on-fill)] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Resume PDF</span>
                    </a>
                  </div>
                </object>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
