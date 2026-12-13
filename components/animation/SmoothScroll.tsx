"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const onScrollTop = () => window.scrollTo(0, 0);
      window.addEventListener("arcana:scroll-top", onScrollTop);
      return () => window.removeEventListener("arcana:scroll-top", onScrollTop);
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onScrollTop = () => {
      lenis.scrollTo(0, { immediate: true });
    };
    window.addEventListener("arcana:scroll-top", onScrollTop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("arcana:scroll-top", onScrollTop);
      lenis.destroy();
    };
  }, []);

  return null;
}
