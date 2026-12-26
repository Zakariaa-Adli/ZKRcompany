"use client";

import { useEffect } from "react";

/**
 * Sets --nav-a from 0 to 1 once content scrolls beneath the sticky navbar,
 * giving the bar a solid surface only when it needs one. Passive listener + rAF,
 * no React state, no scroll-linked movement.
 */
export function ScrollVeil() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    let state = "";

    const update = () => {
      raf = 0;
      const next = window.scrollY > 24 ? "1" : "0";
      if (next !== state) {
        state = next;
        root.style.setProperty("--nav-a", next);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
