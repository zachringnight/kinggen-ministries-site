"use client";

import { useEffect } from "react";

/** Opts the page into reveal/hero motion. Without it (no JS, reduced motion) nothing is hidden. */
export default function MotionReady() {
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("motion-ready");
  }, []);

  return null;
}
