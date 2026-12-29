"use client";

import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import SplitText from "@/components/react-bits/SplitText/SplitText";
import AnimatedContent from "@/components/react-bits/AnimatedContent/AnimatedContent";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/content";

/** Opening scene: giant wide-display typography over the living Silk canvas. */
export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden">
      <Container className="flex flex-1 flex-col justify-center pb-16 pt-16 sm:pb-24 sm:pt-20">
        <p className="mb-8 flex items-center gap-3 text-[13px] text-fg/75">
          <span className="inline-block h-2 w-2 rounded-full bg-current" style={{ color: "rgb(var(--current))" }} aria-hidden />
          <span>
            {site.name} · {site.founder}
          </span>
        </p>

        <SplitText
          tag="h1"
          text="Digital products, shaped with intent."
          splitType="words"
          trigger="load"
          effect="rise"
          delay={55}
          duration={0.6}
          from={{ y: 26, opacity: 0.45 }}
          to={{ y: 0, opacity: 1 }}
          textAlign="left"
          className="max-w-[18ch] font-display text-[clamp(2.9rem,8vw,7.25rem)] leading-[0.97] text-fg"
        />

        <div className="mt-10 flex items-center gap-4" aria-hidden>
          <span className="h-px flex-1" style={{ backgroundColor: "rgb(var(--current) / 0.6)" }} />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "rgb(var(--ember))" }} />
        </div>

        <AnimatedContent trigger="mount" once distance={18} duration={0.6} delay={0.22} threshold={0} className="mt-8">
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-fg/85 sm:text-lg">
            ZKR Company is the creative software development practice of {site.founder}. I design, build and ship
            websites, web applications and custom systems — working directly with you from first idea to launch.
          </p>
        </AnimatedContent>

        <AnimatedContent trigger="mount" once distance={18} duration={0.6} delay={0.32} threshold={0} className="mt-10">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href="#contact" arrow magnetic className="min-w-[13rem]">
              Start a project
            </ButtonLink>
            <Link href="#work" className="u-link group inline-flex min-h-12 items-center gap-2 text-[15px] font-medium">
              Explore real work
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none" aria-hidden />
            </Link>
          </div>
        </AnimatedContent>
      </Container>

      <div className="border-t border-fg/15 bg-[rgb(var(--scrim)/0.35)]">
        <Container className="flex flex-col gap-2 py-4 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>{site.availability}</span>
          <span className="t-mono">33.5731° N, 7.5898° W</span>
          <span>{site.region}</span>
        </Container>
      </div>
    </section>
  );
}
