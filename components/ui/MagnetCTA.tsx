"use client";

import { useEffect, useState } from "react";
import Magnet from "@/components/react-bits/Magnet/Magnet";

/**
 * Desktop-only magnetic pull on the primary action. Disabled on touch/coarse
 * pointers and when prefers-reduced-motion is set (Magnet handles the latter).
 */
export function MagnetCTA({ children, className }: { children: React.ReactNode; className?: string }) {
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <Magnet
      disabled={!finePointer}
      padding={80}
      magnetStrength={2.6}
      maxOffset={10}
      spring={{ stiffness: 220, damping: 18, mass: 0.6 }}
      className={className}
    >
      {children}
    </Magnet>
  );
}
