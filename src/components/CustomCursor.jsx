import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 380, damping: 32, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 380, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateMedia = () => setEnabled(media.matches);
    updateMedia();

    media.addEventListener('change', updateMedia);
    return () => media.removeEventListener('change', updateMedia);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        const interactive = target.closest(
          'a, button, [role="button"], input, textarea, [data-cursor="interactive"]'
        );
        setHoveringInteractive(Boolean(interactive));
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

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hoveringInteractive ? 1.55 : 1,
          borderColor: hoveringInteractive ? 'var(--accent)' : 'var(--border-strong)',
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="fixed top-0 left-0 h-7 w-7 rounded-full border transition-colors"
      />
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hoveringInteractive ? 0.6 : 1,
        }}
        transition={{ duration: 0.1 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
      />
    </div>
  );
}
