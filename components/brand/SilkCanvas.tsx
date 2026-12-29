"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Silk from "@/components/react-bits/Silk/Silk";

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
};
const isDarkNow = () => document.documentElement.classList.contains("dark");

/**
 * ZKR Company's living canvas — the licensed free React Bits `Silk` shader,
 * tuned to draped ocean-ink satin with cyan highlights.
 *
 * Fixed full-viewport layer behind content. Its legibility veil keeps text
 * readable; Silk's own pointer response is subtle and never blocks controls
 * (all interactive content sits above z-10). DPR capped, motion paused for
 * reduced-motion users and when off-screen or hidden (handled inside Silk).
 */
export function SilkCanvas() {
  const isDark = useSyncExternalStore(subscribe, isDarkNow, () => true);
  const [dpr, setDpr] = useState(1);

  // Reduce shaded pixels on small screens, low-core devices, or software WebGL.
  useEffect(() => {
    let value = 1;
    if (window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4) value = 0.75;
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      const ext = gl?.getExtension("WEBGL_debug_renderer_info");
      const renderer = ext ? String(gl?.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
      if (/swiftshader|llvmpipe|software|basic render driver/i.test(renderer)) value = Math.min(value, 0.6);
    } catch {
      /* renderer info unavailable */
    }
    queueMicrotask(() => setDpr(value));
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="silk-fallback absolute inset-0" />
      <div className="pointer-events-auto absolute inset-0">
        <Silk
          speed={0.7}
          scale={0.95}
          rotation={-18}
          color={isDark ? "#12324a" : "#c6dfe9"}
          sheenColor={isDark ? "#8ff2fa" : "#ffffff"}
          noiseIntensity={0.6}
          sheen={1.1}
          depth={0.85}
          glow={isDark ? 0.55 : 0.22}
          ripple={0.55}
          wave={0.85}
          variation={0.12}
          mouseInteraction
          interactionStrength={0.45}
          clickRipple={false}
          intro={false}
          fade={0}
          lightMode={!isDark}
          dpr={dpr}
        />
      </div>
      <div className="silk-veil absolute inset-0" />
      <div className="silk-grain absolute inset-0" />
    </div>
  );
}
