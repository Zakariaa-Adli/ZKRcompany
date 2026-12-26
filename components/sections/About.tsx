import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PortfolioLink } from "@/components/ui/PortfolioLink";
import { resolveFounderPortrait } from "@/lib/project-images";
import { site } from "@/lib/content";

/** Portrait slot: shows public/founder/portrait.webp when present, otherwise a clean labelled frame. */
export function PortraitSlot({ className }: { className?: string }) {
  const portrait = resolveFounderPortrait(`Portrait of ${site.founder}`);
  if (portrait) {
    return (
      <div className={`relative overflow-hidden border border-fg/15 ${className ?? ""}`}>
        <Image
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          sizes="(min-width: 1024px) 400px, 80vw"
          className="h-auto w-full"
        />
        <span className="absolute left-0 top-0 h-1 w-14 bg-accent" aria-hidden />
      </div>
    );
  }
  return null;
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-fg/10">
      <Container className="py-24 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="w-full max-w-[15rem] sm:max-w-xs lg:col-span-4 lg:max-w-sm">
            <PortraitSlot />
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <span className="mb-8 block h-px w-14 bg-accent" aria-hidden />
            <h2 id="about-heading" className="text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.04]">
              I&apos;m {site.founder}, the developer behind ZKR.
            </h2>
            <div className="mt-8 flex max-w-[54ch] flex-col gap-5 text-lg leading-relaxed text-muted">
              <p>
                I started ZKR to work directly with businesses and founders who care about the quality of what they put
                online.
              </p>
              <p>
                I handle the design, development and deployment myself, so there are no account managers or unnecessary
                hand-offs.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link href="/about" className="u-link group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold">
                More about me <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" aria-hidden />
              </Link>
              <PortfolioLink />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
