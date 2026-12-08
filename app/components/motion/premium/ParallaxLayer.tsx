"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ParallaxLayerProps {
  children: ReactNode;
  /** Maximum travel in px; clamped to 40. */
  max?: number;
  className?: string;
}

/** Decorative layer that drifts slower than the page. Does nothing under reduced motion. */
export default function ParallaxLayer({ children, max = 32, className = "" }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const limit = Math.min(Math.abs(max), 40);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.parentElement?.getBoundingClientRect() ?? el.getBoundingClientRect();
      const progress = Math.max(
        -1,
        Math.min(1, (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight),
      );
      el.style.transform = `translate3d(0, ${(-progress * limit).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [limit]);

  return (
    <div ref={ref} aria-hidden="true" className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
