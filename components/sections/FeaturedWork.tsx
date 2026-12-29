import Image from "next/image";
import { ArrowUpRight, ExternalLink, Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCover } from "@/components/work/ProjectCover";
import { projects, type Project } from "@/lib/projects";

function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] text-muted">
      {project.disclosure && <span className="text-current">{project.disclosure}</span>}
      <ul className="flex flex-wrap gap-x-4 gap-y-1" aria-label="Technologies">
        {project.stack.map((tech) => (
          <li key={tech} className="flex items-baseline gap-2">
            <span className="h-1 w-1 rounded-full" style={{ backgroundColor: "rgb(var(--current))" }} aria-hidden />
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[14px] font-medium">
      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="u-link inline-flex min-h-11 items-center gap-2">
        Visit live <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        <span className="sr-only"> version of {project.title}</span>
      </a>
      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="u-link inline-flex min-h-11 items-center gap-2">
        View source <Code2 className="h-3.5 w-3.5" aria-hidden />
        <span className="sr-only"> for {project.title}</span>
      </a>
    </div>
  );
}

/** Five real, verifiable projects presented in varied editorial compositions. */
export function FeaturedWork() {
  const [lead, store, resume, coffee, festival] = projects;

  return (
    <section id="work" aria-labelledby="work-heading" className="py-24 lg:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            id="work-heading"
            label="Featured work"
            title={<>Shipped, live, and open to inspect.</>}
            description="Five real projects with live deployments and public repositories. Demos and concepts are labelled honestly."
          />
          <p className="t-mono max-w-[26ch] text-muted">Hover the lead image to inspect the detail</p>
        </div>

        {/* Lead feature: full-width lens inspection + problem/solution narrative. */}
        <Reveal className="mt-14">
          <article aria-labelledby={`project-${lead.slug}`}>
            <ProjectCover
              src={lead.cover}
              alt={`${lead.title} — ${lead.category} homepage screenshot`}
              sizes="(min-width: 1536px) 1408px, (min-width: 1280px) 1216px, 100vw"
              aspect="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1]"
              interactive="lens"
            />
            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <h3 id={`project-${lead.slug}`} className="text-[clamp(2rem,4vw,3.25rem)] leading-none">
                  {lead.title}
                </h3>
                <p className="mt-3 text-[15px] text-muted">{lead.category}</p>
                <p className="mt-6 max-w-[48ch] text-[16px] leading-relaxed text-fg/85">{lead.summary}</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                <div className="border-t border-fg/15 pt-4">
                  <h4 className="text-[15px] font-semibold">The problem</h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{lead.problem}</p>
                </div>
                <div className="border-t border-fg/15 pt-4">
                  <h4 className="text-[15px] font-semibold">The solution</h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{lead.solution}</p>
                </div>
                <div className="sm:col-span-2">
                  <ProjectMeta project={lead} />
                  <ProjectLinks project={lead} />
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Asymmetric pair: staggered vertical rhythm, no identical cards. */}
        <div className="mt-24 grid gap-16 md:grid-cols-2 md:gap-10 lg:mt-32 lg:gap-16">
          {[store, resume].map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08} className={i === 1 ? "md:mt-24" : ""}>
              <article aria-labelledby={`project-${project.slug}`}>
                <ProjectCover
                  src={project.cover}
                  alt={`${project.title} — ${project.category} screenshot`}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  aspect="aspect-[16/10]"
                  interactive="glare"
                />
                <h3 id={`project-${project.slug}`} className="mt-6 text-[clamp(1.8rem,3vw,2.5rem)] leading-none">
                  {project.title}
                </h3>
                <p className="mt-3 text-[15px] text-muted">{project.category}</p>
                {project.disclosure && <p className="t-mono mt-2 text-muted">{project.disclosure}</p>}
                <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-fg/85">{project.summary}</p>
                <ProjectMeta project={project} />
                <ProjectLinks project={project} />
              </article>
            </Reveal>
          ))}
        </div>

        {/* Brand + concept work: alternating wide bands with real screenshot galleries. */}
        <div className="mt-24 space-y-24 lg:mt-32 lg:space-y-32">
          {[coffee, festival].map((project, i) => (
            <Reveal key={project.slug}>
              <article
                aria-labelledby={`project-${project.slug}`}
                className="grid items-center gap-10 border-t border-fg/15 pt-12 lg:grid-cols-12 lg:gap-14"
              >
                <div className={i === 1 ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}>
                  <ProjectCover
                    src={project.cover}
                    alt={`${project.title} — ${project.category} screenshot`}
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    aspect="aspect-[16/10]"
                    interactive="glare"
                  />
                  {project.gallery && (
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {project.gallery.slice(0, 4).map((src, n) => (
                        <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-sm border border-fg/15 bg-[#07141f]">
                          <Image
                            src={src}
                            alt={`${project.title} screenshot ${n + 1}`}
                            fill
                            sizes="(min-width: 640px) 12vw, 45vw"
                            loading="eager"
                            fetchPriority="low"
                            className="object-cover object-top"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className={i === 1 ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"}>
                  <h3 className="text-[clamp(2rem,4vw,3.25rem)] leading-none" id={`project-${project.slug}`}>
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[15px] text-muted">{project.category}</p>
                  {project.disclosure && <p className="t-mono mt-2 text-muted">{project.disclosure}</p>}
                  <p className="mt-6 max-w-[50ch] text-[16px] leading-relaxed text-fg/85">{project.summary}</p>
                  <div className="mt-6 grid gap-4 border-t border-fg/15 pt-5 sm:grid-cols-2">
                    <div>
                      <h4 className="text-[14px] font-semibold">The problem</h4>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{project.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-[14px] font-semibold">The solution</h4>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{project.solution}</p>
                    </div>
                  </div>
                  <ProjectMeta project={project} />
                  <ProjectLinks project={project} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-16 flex items-center gap-3 text-[14px] text-muted">
          <ArrowUpRight className="h-4 w-4 text-current" style={{ color: "rgb(var(--current))" }} aria-hidden />
          Every project above has a live link and a public source repository.
        </p>
      </Container>
    </section>
  );
}
