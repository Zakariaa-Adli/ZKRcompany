import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/content";

export function ServiceRows({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ol className="border-t border-fg/12">
      {services.map((s) => (
        <li key={s.id} className="border-b border-fg/12 py-9 sm:py-11">
          <Reveal className="grid gap-5 lg:grid-cols-12 lg:gap-10">
            <H className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight lg:col-span-4">{s.title}</H>
            <p className="max-w-[46ch] text-lg leading-relaxed text-muted lg:col-span-4">{s.description}</p>
            <ul className="flex flex-col gap-2 text-[15px] text-fg/80 lg:col-span-4 lg:pt-1">
              {s.points.map((p) => (
                <li key={p} className="flex items-baseline gap-3">
                  <span className="inline-block h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="border-t border-fg/10">
      <Container className="py-24 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 id="services-heading" className="max-w-3xl text-[clamp(2.5rem,5.4vw,4.5rem)] leading-none">
              From identity to deployed code.
            </h2>
            <p className="mt-5 max-w-[50ch] text-lg text-muted">
              Four ways I help — handled by one person from the first conversation to launch.
            </p>
          </Reveal>
          <Link href="/services" className="u-link group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold">
            Services in detail <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" aria-hidden />
          </Link>
        </div>
        <div className="mt-14">
          <ServiceRows />
        </div>
      </Container>
    </section>
  );
}
