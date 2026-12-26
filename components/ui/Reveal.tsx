"use client";

import FadeContent from "@/components/react-bits/FadeContent/FadeContent";

/**
 * Shared scroll reveal built on React Bits `FadeContent` (GSAP + ScrollTrigger).
 * - Plays once, plain fade, no blur or transform on large surfaces.
 * - Server output is visible; with reduced motion GSAP skips the tween entirely.
 * - Don't wrap the hero headline in this (it has its own SplitText entrance).
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  /** Accepted for existing call sites; all reveals now share one calm fade. */
  variant?: "rise" | "image";
  /** Stagger in seconds. */
  delay?: number;
}) {
  return (
    <FadeContent
      trigger="scroll"
      once
      effect="fade"
      blur={false}
      duration={0.65}
      delay={delay}
      threshold={0.12}
      className={className}
    >
      {children}
    </FadeContent>
  );
}
