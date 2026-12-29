"use client";

import FadeContent from "@/components/react-bits/FadeContent/FadeContent";
import AnimatedContent from "@/components/react-bits/AnimatedContent/AnimatedContent";

/** One calm, one-shot scroll reveal on React Bits `FadeContent` or `AnimatedContent`. */
export function Reveal({
  children,
  className,
  delay = 0,
  direction,
}: {
  children: React.ReactNode;
  className?: string;
  /** Stagger in seconds. */
  delay?: number;
  /** Optional directional slide (otherwise a plain fade). */
  direction?: "vertical" | "horizontal";
  reverse?: boolean;
}) {
  if (direction) {
    return (
      <AnimatedContent
        trigger="scroll"
        once
        distance={24}
        direction={direction}
        duration={0.6}
        delay={delay}
        threshold={0.12}
        className={className}
      >
        {children}
      </AnimatedContent>
    );
  }
  return (
    <FadeContent
      trigger="scroll"
      once
      effect="fade"
      blur={false}
      duration={0.6}
      delay={delay}
      threshold={0.12}
      className={className}
    >
      {children}
    </FadeContent>
  );
}
