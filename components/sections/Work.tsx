import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { FeaturedProject } from "@/components/work/FeaturedProject";
import { projects } from "@/lib/projects";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading">
      <Container className="pt-24 pb-24 sm:pt-32 sm:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 id="work-heading" className="text-[clamp(2.5rem,5.4vw,4.5rem)] leading-none">
              Selected work
            </h2>
            <p className="mt-4 text-lg text-muted">Two real projects, designed and built end to end.</p>
          </Reveal>
          <Link href="/work" className="u-link group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold">
            All work <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" aria-hidden />
          </Link>
        </div>

        <div className="mt-16">
          <FeaturedProject project={projects[0]} index={1} layout="wide" interactiveCover />
        </div>
      </Container>

      {/* Full-bleed dark band gives the second project a different atmosphere. */}
      <div className="surface-dark border-y border-fg/10 bg-[#091522] text-fg">
        <Container className="py-24 sm:py-32">
          <FeaturedProject project={projects[1]} index={2} layout="split" />
        </Container>
      </div>
    </section>
  );
}
