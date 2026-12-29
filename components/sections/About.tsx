import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal direction="horizontal" className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-md border border-fg/15 bg-[#07141f]/60">
              <Image
                src="/founder/portrait.webp"
                alt={`Portrait of ${site.founder}`}
                width={900}
                height={1125}
                sizes="(min-width: 1024px) 40vw, 88vw"
                className="h-auto w-full object-cover"
              />
              <span className="absolute left-0 top-0 h-1 w-16" style={{ backgroundColor: "rgb(var(--current))" }} aria-hidden />
            </div>
            <p className="t-mono mt-4 text-muted">{site.founder} · {site.role}</p>
          </Reveal>

          <div className="lg:col-span-7 lg:pl-4">
            <SectionHeading
              id="about-heading"
              label="About ZKR"
              title={<>One person, from first idea to deployed product.</>}
            />
            <Reveal className="mt-8 flex max-w-[56ch] flex-col gap-5 text-[17px] leading-relaxed text-fg/85">
              <p>
                ZKR Company is the practice I work under as an independent developer. I started it to work directly with
                founders and teams who care about the quality of what they put online.
              </p>
              <p>
                That means no account managers, no hand-offs between a design team and a development team, and no
                distance between the person you speak with and the person writing the code. I shape the interface, build
                the system, test it across devices and deploy it.
              </p>
              <p>
                The work is grounded in real technologies and verifiable projects — built to be clear, fast and easy to
                maintain long after launch.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 grid gap-6 border-t border-fg/15 pt-6 sm:grid-cols-2">
              <div>
                <p className="t-mono text-muted">Based in</p>
                <p className="mt-1.5 text-[15px]">Casablanca, Morocco</p>
              </div>
              <div>
                <p className="t-mono text-muted">Working</p>
                <p className="mt-1.5 text-[15px]">Remote, worldwide</p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
