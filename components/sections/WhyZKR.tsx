import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { differentiators } from "@/lib/content";

export function WhyZKR() {
  return (
    <section id="why-zkr" aria-labelledby="why-heading" className="py-24 lg:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              id="why-heading"
              label="Why ZKR"
              title={<>Craft you can talk to directly.</>}
              description="A smaller way of working, with more care in every decision and nobody between you and the code."
            />
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-x-12 sm:grid-cols-2">
              {differentiators.map((item, i) => (
                <li key={item.title} className="border-t border-fg/15 pt-5">
                  <Reveal delay={(i % 2) * 0.05}>
                    <h3 className="text-[19px] font-medium leading-snug">{item.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{item.text}</p>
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
