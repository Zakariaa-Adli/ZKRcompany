"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { buildCategories } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Interactive editorial index — rows expand in place instead of becoming cards. */
export function WhatWeBuild() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="what-we-build" aria-labelledby="build-heading" className="py-24 lg:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            id="build-heading"
            label="What we build"
            title={<>Digital products, from the ground up.</>}
            description="Every engagement starts with the actual problem, then uses the right stack to solve it cleanly."
          />
          <p className="t-mono max-w-[24ch] text-muted">Select a line to see how it is approached</p>
        </div>

        <div className="mt-14 border-t border-fg/15">
          {buildCategories.map((item, i) => {
            const expanded = open === i;
            return (
              <Reveal key={item.title} delay={i * 0.03}>
                <div className="border-b border-fg/15">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`build-panel-${i}`}
                    onClick={() => setOpen(expanded ? null : i)}
                    className="group flex min-h-20 w-full items-center gap-6 py-5 text-left md:min-h-24"
                  >
                    <span
                      className={cn(
                        "h-px w-6 shrink-0 transition-all duration-200 motion-reduce:transition-none",
                        expanded ? "w-10" : "opacity-40 group-hover:opacity-100"
                      )}
                      style={{ backgroundColor: "rgb(var(--current))" }}
                      aria-hidden
                    />
                    <span className="flex-1 font-display text-[clamp(1.35rem,2.8vw,2.25rem)] leading-tight [font-stretch:112%]">
                      {item.title}
                    </span>
                    <Plus
                      className={cn(
                        "h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-hover:text-fg motion-reduce:transition-none",
                        expanded && "rotate-45 text-current"
                      )}
                      aria-hidden
                    />
                  </button>

                  <div
                    id={`build-panel-${i}`}
                    inert={!expanded}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                      expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-4 pb-8 pl-12 pr-4 md:grid-cols-12 md:gap-10">
                        <p className="text-[16px] leading-relaxed text-fg/85 md:col-span-7">{item.summary}</p>
                        <p className="text-[15px] leading-relaxed text-muted md:col-span-5">{item.detail}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
