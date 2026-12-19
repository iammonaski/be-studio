"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let activeLenis: Lenis | null = null;

/** Returns the active Lenis instance when smooth scrolling is enabled. */
export function getLenis(): Lenis | null {
  return activeLenis;
}

/**
 * Initializes site-wide inertial smooth scrolling via Lenis,
 * respecting the user's `prefers-reduced-motion` setting.
 */
export function SmoothScroll() {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    activeLenis = lenis;
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);

  return null;
}
