import SplitText from "@/components/react-bits/SplitText/SplitText";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { capabilityStreams } from "@/lib/content";

/** Technical ledger — real tools and practices, no invented percentages. */
export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-heading" className="py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-6 flex items-center gap-3 text-[13px] text-muted">
              <span className="inline-block h-px w-8" style={{ backgroundColor: "rgb(var(--current))" }} aria-hidden />
              <span>Capabilities</span>
            </p>
            <div id="capabilities-heading">
              <SplitText
                tag="h2"
                text="A stack chosen to hold up."
                splitType="words"
                trigger="view"
                effect="rise"
                delay={50}
                duration={0.55}
                from={{ y: 20, opacity: 0.5 }}
                to={{ y: 0, opacity: 1 }}
                textAlign="left"
                className="text-[clamp(2.35rem,5vw,4rem)] leading-[1.02]"
              />
            </div>
            <Reveal className="mt-7 max-w-[44ch] text-[17px] leading-relaxed text-muted">
              No buzzword bingo and no made-up proficiency scores. These are the technologies and practices used across
              the shipped work on this page.
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="border-t border-fg/15">
              {capabilityStreams.map((stream, i) => (
                <li key={stream.title}>
                  <Reveal delay={i * 0.04}>
                    <div className="group grid gap-3 border-b border-fg/15 py-7 md:grid-cols-12 md:gap-8">
                      <h3 className="text-[19px] font-medium md:col-span-4">{stream.title}</h3>
                      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-muted md:col-span-8">
                        {stream.items.map((item) => (
                          <li key={item} className="flex items-baseline gap-2.5 transition-colors duration-200 group-hover:text-fg/90">
                            <span className="h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: "rgb(var(--current))" }} aria-hidden />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
