import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { PROFILE } from "../data/profile";
import MagneticCta from "./MagneticCta";

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const [resumeOpen, setResumeOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const openTabLinkRef = useRef(null);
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
        const focusables = [
          openTabLinkRef.current,
          downloadLinkRef.current,
          closeButtonRef.current,
        ].filter(Boolean);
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

              <div className="pt-2">
                <MagneticCta
                  onClick={openResumeModal}
                  className="px-6 py-3.5 text-xs"
                >
                  <FileText className="h-4 w-4" />
                  <span>Resume</span>
                </MagneticCta>
              </div>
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
                    ref={openTabLinkRef}
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-glow-btn inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-2 font-mono-tech text-xs text-[var(--text-primary)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open PDF</span>
                  </a>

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
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <a
                        href={PROFILE.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover-glow-btn inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 font-mono-tech text-xs text-[var(--text-primary)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Open in New Tab</span>
                      </a>
                      <a
                        href={PROFILE.resumeUrl}
                        download="Mahir_Ahmed_Resume.pdf"
                        className="inline-flex items-center gap-2 rounded-lg border border-transparent bg-[var(--accent)] px-4 py-2.5 font-mono-tech text-xs font-semibold text-[var(--accent-on-fill)] transition-colors hover:bg-[var(--accent-hover)]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download Resume PDF</span>
                      </a>
                    </div>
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
