"use client";

import { useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Interactive six-step workflow with keyboard-accessible tabs and a sliding current line. */
export function Process() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const n = processSteps.length;
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    else if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="process" aria-labelledby="process-heading" className="py-24 lg:py-32">
      <Container>
        <SectionHeading
          id="process-heading"
          label="Our process"
          title={<>A clear path from first call to launch.</>}
          description="Six stages, each with a concrete outcome — so you always know what is happening and what comes next."
        />

        <Reveal className="mt-14">
          <div
            role="tablist"
            aria-label="Project stages"
            className="relative grid grid-cols-2 border-t border-fg/15 sm:grid-cols-3 lg:grid-cols-6"
          >
            {processSteps.map((step, i) => (
              <button
                key={step.name}
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={`process-tab-${i}`}
                aria-selected={active === i}
                aria-controls="process-panel"
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "relative flex min-h-16 flex-col gap-1.5 border-b border-fg/10 py-4 pr-4 text-left transition-colors duration-200 sm:min-h-20",
                  active === i ? "text-fg" : "text-muted hover:text-fg/90"
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute -top-px left-0 h-[3px] w-full transition-opacity duration-200 motion-reduce:transition-none",
                    active === i ? "opacity-100" : "opacity-0"
                  )}
                  style={{ backgroundColor: "rgb(var(--current))" }}
                />
                <span className="t-mono opacity-70">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[17px] font-medium">{step.name}</span>
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id="process-panel"
            aria-labelledby={`process-tab-${active}`}
            className="mt-10 grid gap-6 border-l-2 pl-7 sm:pl-10"
            style={{ borderColor: "rgb(var(--current))" }}
          >
            <p className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-tight [font-stretch:112%]">
              {processSteps[active].name}
            </p>
            <p className="max-w-[58ch] text-[17px] leading-relaxed text-muted">{processSteps[active].description}</p>
            <p className="t-mono text-muted">Stage {active + 1} of {processSteps.length}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
