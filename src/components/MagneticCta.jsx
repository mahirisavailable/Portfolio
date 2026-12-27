import { useRef } from "react";
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

const SPRING_CONFIG = { stiffness: 320, damping: 20, mass: 0.4 };

export default function MagneticCta({
  href,
  type = "button",
  className = "px-6 py-3.5 text-xs",
  innerClassName = "gap-2.5",
  children,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, SPRING_CONFIG);
  const smoothY = useSpring(y, SPRING_CONFIG);
  const innerX = useTransform(smoothX, (v) => v * 0.35);
  const innerY = useTransform(smoothY, (v) => v * 0.35);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-9, Math.min(9, offsetX * 0.24)));
    y.set(Math.max(-6, Math.min(6, offsetY * 0.24)));
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Component = href ? m.a : m.button;
  const elementProps = href ? { href } : { type };

  return (
    <Component
      ref={ref}
      {...elementProps}
      {...props}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      style={prefersReducedMotion ? undefined : { x: smoothX, y: smoothY }}
      className={`cta-shimmer group inline-flex items-center rounded-lg border border-transparent bg-[var(--accent)] font-mono-tech font-semibold tracking-wider text-[var(--accent-on-fill)] uppercase hover:bg-[var(--accent-hover)] ${className}`}
    >
      <m.span
        style={prefersReducedMotion ? undefined : { x: innerX, y: innerY }}
        className={`relative z-10 inline-flex items-center ${innerClassName}`}
      >
        {children}
      </m.span>
    </Component>
  );
}
