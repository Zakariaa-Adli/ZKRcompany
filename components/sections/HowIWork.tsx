import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { process, whyUs } from "@/lib/content";

export function HowIWork() {
  return (
    <section id="how-i-work" aria-labelledby="how-heading" className="bg-surface/50">
      <Container className="py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 id="how-heading" className="text-[clamp(2.5rem,4.8vw,4rem)] leading-[1.02]">
              No layers in between.
            </h2>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-muted">
              The person who scopes your project is the person who designs it, writes the code and answers after launch.
            </p>
          </Reveal>
          <ul className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            {whyUs.map((item) => (
              <li key={item.title} className="border-t border-fg/15 pt-5">
                <Reveal>
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{item.description}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        {/* A real sequence deserves numbers — one continuous current connecting the five steps. */}
        <div className="mt-24">
          <h3 className="t-micro mb-8 text-muted">How a project moves</h3>
          <ol className="relative grid border-t border-fg/15 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((p, i) => (
              <li key={p.step} className="relative border-b border-fg/15 py-7 sm:pr-6 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
                <span className="absolute -top-[3px] left-0 h-[5px] w-5 bg-accent lg:left-6 lg:first:left-0" aria-hidden />
                <span className="t-micro block text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-4 text-2xl font-medium tracking-[-0.035em]">{p.step}</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
