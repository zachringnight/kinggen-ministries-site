"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Delay for the Nth sibling in a staggered group, capped so long lists never lag. */
export function stagger(index: number, step = 70, cap = 400): number {
  return Math.min(index * step, cap);
}

interface RevealProps {
  children: ReactNode;
  as?: "div" | "li" | "section";
  /** Delay in milliseconds. */
  delay?: number;
  className?: string;
}

export default function Reveal({ children, as: Tag = "div", delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      // Old browsers: show immediately rather than leave content hidden.
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Tag
      ref={ref as never}
      data-reveal=""
      style={style}
      className={`${revealed ? "is-revealed" : ""} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
