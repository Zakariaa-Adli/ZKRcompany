"use client";

import { useEffect, useRef, useState } from "react";
import HalftoneReveal from "@/components/react-bits/HalftoneReveal/HalftoneReveal";

/**
 * Mounts the WebGL halftone plate only when the cover approaches the viewport.
 * Until then the real next/image photograph underneath is all the visitor sees,
 * so the initial load never pays for shader compilation.
 */
export function HalftoneCover({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      queueMicrotask(() => setActive(true));
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      {active && (
        <HalftoneReveal
          src={src}
          fit="cover"
          mode="duotone"
          shape="dot"
          cellSize={7}
          dotScale={0.95}
          inkColor="#38d3e8"
          accentColor="#c43024"
          paperColor="#0a1a28"
          revealRadius={180}
          softness={0.7}
          linger={1.2}
          reverse={true}
          intro={false}
          clickBurst={false}
          wander={false}
        />
      )}
    </div>
  );
}
