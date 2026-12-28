import { useEffect, useRef, useState } from 'react';
import { m, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const firstMobileLinkRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const focusFrame = requestAnimationFrame(() => {
      firstMobileLinkRef.current?.focus();
    });
    return () => cancelAnimationFrame(focusFrame);
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        requestAnimationFrame(() => {
          menuButtonRef.current?.focus();
        });
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    const handlePointerDown = (e) => {
      if (mobileOpen && headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-primary)_86%,transparent)] backdrop-blur-md"
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Left Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="group inline-flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.14em] text-[var(--text-primary)] uppercase sm:text-base"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[var(--accent)] transition-transform duration-200 group-hover:scale-125"
          />
          <span>{PROFILE.wordmark}</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-1" role="list">
            {PROFILE.navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative px-3.5 py-2 font-mono-tech text-xs tracking-wider uppercase transition-colors ${
                      isActive
                        ? 'text-[var(--accent-ink)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <m.span
                        layoutId="nav-active-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute right-3.5 bottom-0.5 left-3.5 h-[2px] bg-[var(--accent)]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="h-5 w-px bg-[var(--border)]" aria-hidden="true" />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="hover-glow-btn inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu (absolute overlay so toggling never shifts sticky header height) */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute top-full right-0 left-0 z-50 rounded-b-2xl border-t border-b border-[var(--border)] bg-[var(--bg-secondary)] shadow-xl md:hidden"
          >
            <ul className="flex flex-col px-4 py-2" role="list">
              {PROFILE.navLinks.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      ref={idx === 0 ? firstMobileLinkRef : undefined}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between border-b border-[var(--border)] py-3.5 font-mono-tech text-xs tracking-wider uppercase last:border-b-0 ${
                        isActive ? 'text-[var(--accent-ink)]' : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
      {/* 1px Scroll Progress Hairline */}
      <m.div
        aria-hidden="true"
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-[var(--accent)]"
      />
    </header>
  );
}
