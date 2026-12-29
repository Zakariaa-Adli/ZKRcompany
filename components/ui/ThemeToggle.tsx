"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
};
const isDarkNow = () => document.documentElement.classList.contains("dark");

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, isDarkNow, () => true);
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  function toggle() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem("zkr-theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex h-11 w-11 items-center justify-center rounded-sm text-muted transition-colors hover:text-fg"
    >
      <span className="relative block h-[18px] w-[18px]" aria-hidden>
        <Moon className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-200 dark:opacity-100" />
        <Sun className="absolute inset-0 h-full w-full opacity-100 transition-opacity duration-200 dark:opacity-0" />
      </span>
    </button>
  );
}
