"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import FocusLens from "@/components/react-bits/FocusLens/FocusLens";
import GlareHover from "@/components/react-bits/GlareHover/GlareHover";
import { cn } from "@/lib/utils";

/**
 * Real project cover with two purposeful interactions:
 *  - desktop: React Bits `FocusLens` lets visitors inspect the actual screenshot
 *    (lazy-mounted near viewport, pinned with click, arrow keys supported);
 *  - secondary covers: a restrained `GlareHover` sheen on pointer movement.
 * Touch / reduced-motion visitors always get a plain, scrollable next/image.
 */
export function ProjectCover({
  src,
  alt,
  sizes,
  aspect = "aspect-[16/10]",
  interactive = "glare",
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  aspect?: string;
  interactive?: "lens" | "glare" | "none";
  priority?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (interactive !== "lens" || !finePointer) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      queueMicrotask(() => setNear(true));
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [interactive, finePointer]);

  const image = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      {...(priority ? {} : { loading: "eager" as const, fetchPriority: "low" as const })}
      className="object-cover object-top"
    />
  );

  if (interactive === "lens" && finePointer && near) {
    return (
      <div ref={ref} className={cn("relative w-full overflow-hidden rounded-md border border-fg/15 bg-[#07141f]", aspect, className)}>
        <FocusLens
          src={src}
          alt={alt}
          zoom={1.75}
          diameter={170}
          refraction={0.22}
          dispersion={0}
          softness={0.5}
          showBadge={false}
          radius={0}
          aspectRatio="16 / 10"
          className="!h-full !w-full"
        />
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("relative w-full overflow-hidden rounded-md border border-fg/15 bg-[#07141f]", aspect, className)}>
      {interactive === "glare" && finePointer ? (
        <GlareHover
          width="100%"
          height="100%"
          glareColor="#8ff2fa"
          glareOpacity={0.14}
          glareAngle={-30}
          glareSize={32}
          variant="sheen"
          mode="hover"
          borderRadius="0px"
          intro={false}
          className="!absolute !inset-0"
        >
          {image}
        </GlareHover>
      ) : (
        image
      )}
    </div>
  );
}
