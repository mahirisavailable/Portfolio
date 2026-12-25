import { useEffect, useRef, useState } from 'react';
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import heroPortraitCutout from '../assets/hero-portrait-cutout.png';

const formatDhakaTime = () => {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Dhaka',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
};

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const ctaRef = useRef(null);
  const [dhakaTime, setDhakaTime] = useState(formatDhakaTime);

  const ctaX = useMotionValue(0);
  const ctaY = useMotionValue(0);
  const springConfig = { stiffness: 320, damping: 20, mass: 0.4 };
  const smoothCtaX = useSpring(ctaX, springConfig);
  const smoothCtaY = useSpring(ctaY, springConfig);
  const innerCtaX = useTransform(smoothCtaX, (v) => v * 0.35);
  const innerCtaY = useTransform(smoothCtaY, (v) => v * 0.35);

  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);
  const parallaxSpring = { stiffness: 120, damping: 22, mass: 0.6 };
  const smoothParallaxX = useSpring(parallaxX, parallaxSpring);
  const smoothParallaxY = useSpring(parallaxY, parallaxSpring);
  const haloX = useTransform(smoothParallaxX, (v) => v * -0.75);
  const haloY = useTransform(smoothParallaxY, (v) => v * -0.75);

  const handleCtaPointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const el = ctaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    ctaX.set(Math.max(-9, Math.min(9, offsetX * 0.24)));
    ctaY.set(Math.max(-6, Math.min(6, offsetY * 0.24)));
  };

  const handleCtaPointerLeave = () => {
    ctaX.set(0);
    ctaY.set(0);
  };

  useEffect(() => {
    const tick = () => setDhakaTime(formatDhakaTime());
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    el.style.setProperty('--spot-x', `${relX}px`);
    el.style.setProperty('--spot-y', `${relY}px`);
    el.style.setProperty('--spot-opacity', '1');

    const normX = relX / rect.width - 0.5;
    const normY = relY / rect.height - 0.5;
    parallaxX.set(normX * 22);
    parallaxY.set(normY * 12);
  };

  const handlePointerLeave = () => {
    sectionRef.current?.style.setProperty('--spot-opacity', '0');
    parallaxX.set(0);
    parallaxY.set(0);
  };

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
      ref={sectionRef}
      id="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-[var(--border)] bg-[var(--bg-primary)]"
    >
      {/* Background architectural grid, cursor-reactive spotlight, ambient glow, grain & vignette */}
      <div aria-hidden="true" className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-70" />
      <div aria-hidden="true" className="hero-grid-spotlight pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-cursor-glow pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="ambient-radial-tr pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="ambient-radial-bl pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-film-grain pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-vignette pointer-events-none absolute inset-0" />

      {/* Main Content + Responsive Portrait Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-4 pt-11 sm:px-6 sm:pt-16 lg:flex-row lg:items-center lg:justify-start lg:px-8 lg:pt-16 lg:pb-12">
        {/* Copy Column: centered editorial stack on mobile/tablet, left-aligned on desktop */}
        <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center lg:mx-0 lg:max-w-[58%] lg:items-start lg:text-left xl:max-w-2xl">
          {/* Eyebrow Label */}
          <m.div
            {...fadeUp(0.05)}
            className="mb-5 flex flex-wrap items-center justify-center gap-3 sm:mb-7 lg:justify-start"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-1.5 font-mono-tech text-[10px] font-medium tracking-[0.16em] text-[var(--accent-ink)] uppercase sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {PROFILE.heroLabel}
            </span>
          </m.div>

          {/* Editorial Display Heading */}
          <m.h1
            {...fadeUp(0.12)}
            className="font-display text-[2.35rem] leading-[1.05] font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl md:text-6xl lg:text-[4.35rem] lg:leading-[1.02] xl:text-[4.9rem]"
          >
            <span className="block">{PROFILE.heroHeadlineLine1}</span>
            <span className="mt-1 block text-[var(--accent-ink)]">
              {PROFILE.heroHeadlineLine2}
            </span>
          </m.h1>

          {/* Introduction */}
          <m.p
            {...fadeUp(0.2)}
            className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)] sm:mt-6 sm:max-w-lg sm:text-lg lg:max-w-xl lg:text-xl"
          >
            {PROFILE.heroIntro}
          </m.p>

          {/* Primary & Secondary CTAs */}
          <m.div
            {...fadeUp(0.28)}
            className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-9 sm:gap-3.5 lg:justify-start"
          >
            <m.a
              ref={ctaRef}
              href="#projects"
              onPointerMove={handleCtaPointerMove}
              onPointerLeave={handleCtaPointerLeave}
              onPointerCancel={handleCtaPointerLeave}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              style={
                prefersReducedMotion ? undefined : { x: smoothCtaX, y: smoothCtaY }
              }
              className="cta-shimmer group inline-flex items-center rounded-lg border border-transparent bg-[var(--accent)] px-4 py-3 font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--accent-on-fill)] uppercase hover:bg-[var(--accent-hover)] sm:px-6 sm:py-3.5 sm:text-xs"
            >
              <m.span
                style={
                  prefersReducedMotion ? undefined : { x: innerCtaX, y: innerCtaY }
                }
                className="relative z-10 inline-flex items-center gap-2"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
              </m.span>
            </m.a>

            <a
              href="#contact"
              className="hover-glow-btn inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-3 font-mono-tech text-[11px] font-medium tracking-wider text-[var(--text-primary)] uppercase sm:px-6 sm:py-3.5 sm:text-xs"
            >
              <span>Get In Touch</span>
            </a>
          </m.div>
        </div>

        {/* Portrait Stage: crisp centered cutout below copy on mobile/tablet, right-anchored with parallax on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-2 flex w-full shrink-0 items-end justify-center select-none sm:mt-4 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-auto lg:justify-end"
        >
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative -mb-px aspect-square w-[345px] max-w-[92vw] sm:w-[430px] md:w-[485px] lg:right-[-24px] lg:w-[510px] xl:right-[-28px] xl:w-[580px]"
          >
            {/* Bright radial green halo drifting slightly opposite the cutout */}
            <m.div
              style={prefersReducedMotion ? undefined : { x: haloX, y: haloY }}
              className="hero-rim-halo absolute inset-[-8%] rounded-full"
            />

            {/* True-alpha transparent cutout at full clarity across all viewports */}
            <m.div
              style={
                prefersReducedMotion ? undefined : { x: smoothParallaxX, y: smoothParallaxY }
              }
              className="relative h-full w-full"
            >
              <img
                src={heroPortraitCutout}
                alt=""
                width="1024"
                height="1024"
                loading="eager"
                decoding="async"
                className="hero-cutout-img h-full w-full object-contain object-bottom"
              />
            </m.div>
          </m.div>
        </div>
      </div>

      {/* Minimal Bottom Telemetry Strip */}
      <div className="relative z-20 border-t border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-secondary)_88%,transparent)] backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 font-mono-tech text-[11px] text-[var(--text-muted)] sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>{PROFILE.locationLabel}</span>
            {dhakaTime && (
              <>
                <span className="text-[var(--border-strong)]">/</span>
                <span className="tabular-nums text-[var(--text-secondary)]">
                  {dhakaTime} GMT+6
                </span>
              </>
            )}
          </div>

          <a
            href="#about"
            className="group inline-flex items-center gap-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-ink)]"
          >
            <span>Scroll</span>
            <span
              aria-hidden="true"
              className="scroll-cue-line relative block h-4 w-px overflow-hidden bg-[var(--border-strong)]"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
