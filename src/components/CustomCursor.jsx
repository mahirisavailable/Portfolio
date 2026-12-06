import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'link' | 'hidden'

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateMedia = () => setEnabled(media.matches);
    updateMedia();

    media.addEventListener('change', updateMedia);
    return () => media.removeEventListener('change', updateMedia);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const root = document.documentElement;
    if (enabled && !prefersReducedMotion) {
      root.classList.add('custom-cursor-active');
    } else {
      root.classList.remove('custom-cursor-active');
    }
    return () => root.classList.remove('custom-cursor-active');
  }, [enabled, prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        if (target.closest('input, textarea, select, [contenteditable="true"]')) {
          setCursorMode('hidden');
          return;
        }
        const interactive = target.closest(
          'a, button, [role="button"], [data-cursor="interactive"]'
        );
        setCursorMode(interactive ? 'link' : 'default');
      } else {
        setCursorMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || prefersReducedMotion) return null;

  const isVisible = visible && cursorMode !== 'hidden';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 flex items-center justify-center"
      >
        <AnimatePresence initial={false}>
          {cursorMode === 'link' ? (
            <motion.div
              key="link"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              className="absolute flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-on-fill)] shadow-sm"
            >
              <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
            </motion.div>
          ) : (
            <motion.svg
              key="default"
              width="34"
              height="34"
              viewBox="0 0 36 36"
              fill="none"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              className="absolute text-[var(--accent-ink)]"
            >
              {/* Outer reticle ring */}
              <circle
                cx="18"
                cy="18"
                r="9"
                stroke="currentColor"
                strokeWidth="1.35"
              />
              {/* Four precision crosshair ticks */}
              <line x1="18" y1="2.5" x2="18" y2="12.5" stroke="currentColor" strokeWidth="1.35" />
              <line x1="18" y1="23.5" x2="18" y2="33.5" stroke="currentColor" strokeWidth="1.35" />
              <line x1="2.5" y1="18" x2="12.5" y2="18" stroke="currentColor" strokeWidth="1.35" />
              <line x1="23.5" y1="18" x2="33.5" y2="18" stroke="currentColor" strokeWidth="1.35" />
              {/* Center precision dot */}
              <circle cx="18" cy="18" r="1.75" fill="currentColor" />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
