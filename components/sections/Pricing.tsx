import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { pricing } from "@/lib/content";

export const pricingNote =
  "Prices are starting points. I confirm scope, timeline and price with you before work begins.";

export function PricingRows({ detailed }: { detailed?: boolean }) {
  return (
    <ul className="border-t border-fg/12">
      {pricing.map((tier) => (
        <li key={tier.name} className="grid gap-5 border-b border-fg/12 py-9 sm:py-11 lg:grid-cols-12 lg:gap-10">
          <h3 className="text-[clamp(1.75rem,3vw,2.25rem)] lg:col-span-3">{tier.name}</h3>
          <p className="lg:col-span-3">
            <span className="font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-none tracking-tight">{tier.price}</span>
            <span className="t-micro mt-2 block text-muted">{tier.note}</span>
          </p>
          <div className="lg:col-span-6">
            <p className="max-w-[46ch] text-lg text-fg/85">{tier.description}</p>
            {detailed && (
              <ul className="mt-6 grid max-w-xl gap-x-8 text-[15px] sm:grid-cols-2">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-baseline gap-3 border-t border-fg/10 py-2.5">
                    <span className="inline-block h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="border-t border-fg/10">
      <Container className="py-24 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 id="pricing-heading" className="max-w-3xl text-[clamp(2.5rem,5.4vw,4.5rem)] leading-none">
              Clear starting prices.
            </h2>
          </Reveal>
          <Link href="/pricing" className="u-link group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold">
            What&apos;s included <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" aria-hidden />
          </Link>
        </div>
        <div className="mt-14">
          <PricingRows />
        </div>
        <p className="mt-7 max-w-[60ch] text-[15px] text-muted">{pricingNote}</p>
      </Container>
    </section>
  );
}
