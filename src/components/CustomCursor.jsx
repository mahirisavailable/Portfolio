import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, AnimatePresence } from 'framer-motion';

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [touchInput, setTouchInput] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'link' | 'hidden'

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  useEffect(() => {
    if (prefersReducedMotion) {
      setFinePointer(false);
      return;
    }

    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateMedia = () => setFinePointer(media.matches);
    updateMedia();

    media.addEventListener('change', updateMedia);
    return () => media.removeEventListener('change', updateMedia);
  }, [prefersReducedMotion]);

  const enabled = finePointer && !touchInput && !prefersReducedMotion;

  useEffect(() => {
    const root = document.documentElement;
    if (enabled) {
      root.classList.add('custom-cursor-active');
    } else {
      root.classList.remove('custom-cursor-active');
    }
    return () => root.classList.remove('custom-cursor-active');
  }, [enabled]);

  useEffect(() => {
    const handlePointer = (e) => {
      if (e.pointerType === 'touch') {
        setTouchInput(true);
        setVisible(false);
      } else if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
        setTouchInput(false);
      }
    };

    window.addEventListener('pointerdown', handlePointer, { passive: true });
    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointer);
      window.removeEventListener('pointermove', handlePointer);
    };
  }, []);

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

  if (!enabled) return null;

  const isVisible = visible && cursorMode !== 'hidden';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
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
            <motion.svg
              key="link"
              width="27"
              height="27"
              viewBox="0 0 36 36"
              fill="none"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              className="absolute text-[var(--accent-ink)]"
            >
              {/* Corner lock brackets */}
              <path
                d="M12 6H6v6M24 6h6v6M12 30H6v-6M24 30h6v-6"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              {/* Target dot */}
              <circle cx="18" cy="18" r="2.4" fill="currentColor" />
            </motion.svg>
          ) : (
            <motion.svg
              key="default"
              width="25"
              height="25"
              viewBox="0 0 36 36"
              fill="none"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              className="absolute text-[var(--accent-ink)]"
            >
              {/* Outer reticle ring */}
              <circle cx="18" cy="18" r="9" stroke="currentColor" strokeWidth="1.5" />
              {/* Four precision crosshair ticks */}
              <line x1="18" y1="2.5" x2="18" y2="12.5" stroke="currentColor" strokeWidth="1.5" />
              <line x1="18" y1="23.5" x2="18" y2="33.5" stroke="currentColor" strokeWidth="1.5" />
              <line x1="2.5" y1="18" x2="12.5" y2="18" stroke="currentColor" strokeWidth="1.5" />
              <line x1="23.5" y1="18" x2="33.5" y2="18" stroke="currentColor" strokeWidth="1.5" />
              {/* Center precision dot */}
              <circle cx="18" cy="18" r="1.9" fill="currentColor" />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
