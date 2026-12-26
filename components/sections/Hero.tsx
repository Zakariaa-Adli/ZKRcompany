import { ArrowDownRight } from "lucide-react";
import Link from "next/link";
import SplitText from "@/components/react-bits/SplitText/SplitText";
import Noise from "@/components/react-bits/Noise";
import { HeroPhoto } from "@/components/BackgroundLayers";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MagnetCTA } from "@/components/ui/MagnetCTA";
import { site } from "@/lib/content";

/**
 * Opening scene. The electric-blue photograph is composed inside this section
 * (not fixed behind the whole site), with a directional ink scrim that keeps the
 * left-hand type legible while leaving the branching structure and its two red
 * embers intact on the right. A single cyan hairline — "the current" — runs from
 * the headline toward the photograph and ends in a signal-red node.
 *
 * The h1 renders as real text on the server; SplitText gives it one restrained
 * word-by-word entrance after fonts settle, and respects reduced motion.
 */
export function Hero() {
  return (
    <section id="hero" className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden">
      <HeroPhoto className="pointer-events-none absolute inset-0 -z-30 [&_img]:absolute [&_img]:inset-0 [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-[58%_48%] md:[&_img]:object-[62%_42%]" />

      {/* Directional scrim: calm reading field on the left, photograph breathes on the right. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgb(var(--bg)/0.76)_0%,rgb(var(--bg)/0.70)_48%,rgb(var(--bg)/0.96)_100%)] md:bg-[linear-gradient(95deg,rgb(var(--bg)/0.97)_0%,rgb(var(--bg)/0.88)_36%,rgb(var(--bg)/0.34)_70%,rgb(var(--bg)/0.10)_100%),linear-gradient(180deg,transparent_72%,rgb(var(--bg))_100%)]"
      />

      {/* Static 35mm grain: one paint, no animation loop. */}
      <Noise opacity={0.055} fps={0} blendMode="overlay" className="-z-10" />

      <Container className="flex flex-1 flex-col justify-end pb-14 pt-24 sm:pb-20 md:justify-center md:pt-16">
        <div className="max-w-[22rem] md:max-w-[34rem]">
          <p className="mb-7 flex items-center gap-3 text-[13px] text-fg/75">
            <span className="signal-dot inline-block h-2 w-2 rounded-full bg-signal" aria-hidden />
            <span>
              {site.name} — {site.founder}, {site.role}
            </span>
          </p>

          <SplitText
            tag="h1"
            text="A direct line from idea to live."
            splitType="words"
            trigger="load"
            effect="rise"
            delay={55}
            duration={0.58}
            from={{ y: 24, opacity: 0.45 }}
            to={{ y: 0, opacity: 1 }}
            textAlign="left"
            className="font-display text-[clamp(2.85rem,7.2vw,6.75rem)] leading-[0.98] text-fg"
          />

          {/* The current: one hairline that ties the type to the photograph. */}
          <div className="mt-9 flex items-center gap-4 md:mt-11" aria-hidden>
            <span className="current-line h-px flex-1 bg-accent/70" />
            <span className="signal-dot h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
          </div>

          <p className="mt-7 max-w-[47ch] text-[17px] leading-relaxed text-fg/85 sm:text-lg">
            I design, build and deploy websites and digital products myself. You work directly with the person writing
            the code — no hand-offs, no layers in between.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <MagnetCTA>
              <ButtonLink href="/contact" arrow className="min-w-48 bg-signal hover:bg-signal/90">
                Start a project
              </ButtonLink>
            </MagnetCTA>
            <Link href="/work" className="u-link group inline-flex min-h-12 items-center gap-2 text-[15px] font-medium">
              See selected work
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none" aria-hidden />
            </Link>
          </div>
        </div>
      </Container>

      <div className="border-t border-fg/15 bg-bg/80">
        <Container className="flex flex-col gap-3 py-4 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>{site.availability}</span>
          <span className="t-micro">Casablanca, Morocco · Remote worldwide</span>
          <span>Web · UI/UX · Brand · SEO</span>
        </Container>
      </div>
    </section>
  );
}
