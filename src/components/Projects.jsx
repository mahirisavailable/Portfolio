import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { FEATURED_PROJECTS, SECONDARY_PROJECTS } from "../data/projects";
import BrandIcon from "./BrandIcon";

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [previewProject, setPreviewProject] = useState(null);
  const closeButtonRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const openPreview = (project) => {
    lastFocusedRef.current = document.activeElement;
    setPreviewProject(project);
  };

  useEffect(() => {
    if (!previewProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setPreviewProject(null);
      } else if (e.key === "Tab") {
        e.preventDefault();
        closeButtonRef.current?.focus();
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
  }, [previewProject]);

  return (
    <section
      id="projects"
      className="overflow-x-clip border-b border-[var(--border)] bg-[var(--bg-secondary)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-10 flex items-center gap-3 font-mono-tech text-xs tracking-[0.18em] text-[var(--accent-ink)] uppercase">
            <span>/* PROJECTS */</span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <div className="mb-12">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              Featured Works
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)] sm:text-lg">
              Playable games, interactive tools, and web builds crafted with
              clean logic and hands-on iteration
            </p>
          </div>

          {/* Alternating Editorial Project Cards */}
          <div className="space-y-10">
            {FEATURED_PROJECTS.map((project, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <m.article
                  key={project.id}
                  initial={
                    prefersReducedMotion
                      ? false
                      : {
                          opacity: 0,
                          x: reverse ? 56 : -56,
                          clipPath: reverse
                            ? "inset(0 0 0 38%)"
                            : "inset(0 38% 0 0)",
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    clipPath: "inset(0 0 0 0)",
                  }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{
                    duration: 0.8,
                    delay: idx === 0 ? 0.05 : 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] transition-colors duration-200 hover:border-[var(--border-strong)] lg:grid-cols-12"
                >
                  {/* Visual Preview */}
                  <button
                    type="button"
                    onClick={() => openPreview(project)}
                    data-cursor="interactive"
                    aria-label={`Inspect ${project.title} preview image`}
                    className={`group/img relative aspect-video w-full overflow-hidden bg-[var(--bg-secondary)] text-left lg:aspect-auto lg:min-h-[340px] lg:col-span-7 ${
                      reverse ? "lg:order-2 lg:border-l" : "lg:border-r"
                    } border-b border-[var(--border)] lg:border-b-0`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={project.imageWidth}
                      height={project.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60"
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="rounded-md border border-white/15 bg-black/75 px-2.5 py-1 font-mono-tech text-[10px] tracking-widest text-[#F0F2EB] uppercase backdrop-blur-sm">
                        Project {project.index}
                      </span>
                    </div>
                    <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/75 px-2.5 py-1 font-mono-tech text-[10px] tracking-wider text-[#F0F2EB] uppercase opacity-90 backdrop-blur-sm transition-opacity duration-200 sm:opacity-0 sm:group-hover/img:opacity-100">
                      <Maximize2 className="h-3 w-3 text-[#B7F34A]" />
                      <span>Expand</span>
                    </span>
                  </button>

                  {/* Content Panel */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10 ${
                      reverse ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech text-[11px] tracking-wider text-[var(--accent-ink)] uppercase">
                          {project.category}
                        </span>
                        {project.team && (
                          <span className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-tech text-[10px] tracking-wider text-[var(--text-secondary)] uppercase">
                            {project.team}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                        {project.description}
                      </p>

                      {project.highlights?.length > 0 && (
                        <ul className="mt-3 space-y-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {project.highlights.map((point) => (
                            <li key={point} className="flex gap-2">
                              <span aria-hidden="true" className="text-[var(--accent-ink)]">
                                •
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Tech Tags */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-6">
                      {project.links.repo && (
                        <a
                          href={project.links.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover-glow-btn group/repo inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 font-mono-tech text-xs text-[var(--text-primary)]"
                        >
                          <BrandIcon
                            name="GitHub"
                            className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)] transition-colors group-hover/repo:text-[var(--accent-ink)]"
                          />
                          <span>Repository</span>
                        </a>
                      )}

                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-transparent bg-[var(--accent)] px-4 py-2 font-mono-tech text-xs font-semibold text-[var(--accent-on-fill)] transition-colors hover:bg-[var(--accent-hover)]"
                        >
                          <span>{project.links.demoLabel || "Live Demo"}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </m.article>
              );
            })}
          </div>

          {/* Secondary Projects Archive */}
          <div className="mt-16">
            <h3 className="mb-6 font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
              Additional Builds &amp; Experiments
            </h3>

            <div className="additional-builds-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SECONDARY_PROJECTS.map((item, idx) => (
                <m.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full"
                >
                  <article className="additional-build-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[11px] text-[var(--accent-ink)]">
                          {item.index}
                        </span>
                        {item.team && (
                          <span className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-tech text-[10px] tracking-wider text-[var(--text-secondary)] uppercase">
                            {item.team}
                          </span>
                        )}
                      </div>

                      <h4 className="mt-3 font-display text-lg font-semibold text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-ink)]">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {item.technologies.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-primary)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-3.5 -mb-2.5 flex flex-wrap items-center gap-x-5 gap-y-0.5 border-t border-[var(--border)] pt-1.5 font-mono-tech text-[11px] sm:mb-0 sm:gap-x-3 sm:pt-4">
                        {item.links.repo ? (
                          <a
                            href={item.links.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/repo -mx-2 inline-flex min-h-[44px] items-center gap-1 px-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-ink)] sm:mx-0 sm:min-h-0 sm:px-0"
                          >
                            <BrandIcon
                              name="GitHub"
                              className="h-3 w-3 shrink-0 text-[var(--text-secondary)] transition-colors group-hover/repo:text-[var(--accent-ink)]"
                            />
                            <span>Code</span>
                          </a>
                        ) : null}

                        {item.links.demo ? (
                          <a
                            href={item.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/demo -mx-2 inline-flex min-h-[44px] items-center gap-1 px-2 text-[var(--accent-ink)] hover:underline sm:mx-0 sm:min-h-0 sm:px-0"
                          >
                            <span>{item.links.demoLabel || "Live"}</span>
                            <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5" />
                          </a>
                        ) : null}

                        {!item.links.repo && !item.links.demo && (
                          <span className="inline-flex min-h-[44px] items-center text-[var(--text-muted)] sm:min-h-0">
                            Links pending
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </m.div>
              ))}
            </div>
          </div>
        </m.div>
      </div>
      {/* Preview Lightbox Modal */}
      <AnimatePresence>
        {previewProject && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setPreviewProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${previewProject.title} preview`}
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
              <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 sm:px-6">
                <div>
                  <span className="font-mono-tech text-[10px] tracking-widest text-[var(--accent-ink)] uppercase">
                    Project {previewProject.index} · {previewProject.category}
                  </span>
                  <h3 className="mt-0.5 font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
                    {previewProject.title}
                  </h3>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setPreviewProject(null)}
                  aria-label="Close preview"
                  className="hover-glow-btn inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="bg-black p-2 sm:p-4">
                <img
                  src={previewProject.image}
                  alt={previewProject.imageAlt}
                  width={previewProject.imageWidth}
                  height={previewProject.imageHeight}
                  className="max-h-[75vh] w-full rounded-xl object-contain"
                />
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
