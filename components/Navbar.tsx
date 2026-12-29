"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navLinks, site } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Solidify the bar only once content can scroll beneath it.
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      root.style.setProperty("--nav-a", window.scrollY > 24 ? "1" : "0");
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

  // Highlight the section currently in view.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.2, 0.5] }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Focus management for the mobile panel: initial focus, Escape, Tab trap.
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("a")?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [buttonRef.current, ...Array.from(panelRef.current?.querySelectorAll<HTMLElement>("a") ?? [])].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="site-nav sticky top-0 z-50 border-b border-fg/10">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="#hero" aria-label="ZKR Company — home" className="-ml-1 flex min-h-11 items-center gap-3 px-1">
          <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-fg/25 bg-[#0e2a40]/60">
            <Image src="/logo/zkr-symbol-pure-white.svg" alt="" width={24} height={24} priority />
          </span>
          <span className="hidden text-[15px] font-semibold tracking-tight [font-stretch:118%] sm:inline">
            ZKR Company
          </span>
        </Link>

        <div className="flex items-center gap-2 md:gap-5">
          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active === link.href.slice(1) ? "location" : undefined}
                className={cn("u-nav text-[14px]", active === link.href.slice(1) ? "text-fg" : "text-muted hover:text-fg")}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle />

          <div className="hidden md:block">
            <ButtonLink href="#contact" magnetic className="min-w-[9.5rem]">
              Start a project
            </ButtonLink>
          </div>

          <button
            ref={buttonRef}
            type="button"
            className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        ref={panelRef}
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-16 border-b border-fg/15 bg-[rgb(var(--scrim)/0.95)] transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none md:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        )}
      >
        <nav aria-label="Mobile">
          <Container className="flex flex-col py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center border-b border-fg/10 text-2xl font-medium [font-stretch:112%]"
              >
                {link.label}
              </Link>
            ))}
            <div onClick={() => setOpen(false)}>
              <ButtonLink href="#contact" className="mt-5 w-full">
                Start a project
              </ButtonLink>
            </div>
            <p className="t-mono mt-5 text-muted">{site.region}</p>
          </Container>
        </nav>
      </div>
    </header>
  );
}
