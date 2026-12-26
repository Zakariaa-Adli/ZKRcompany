import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";
import { resolveProjectImages } from "@/lib/project-images";
import { Reveal } from "@/components/ui/Reveal";
import { CoverImage } from "@/components/work/ProjectImage";
import { SpecList } from "@/components/work/Spec";
import { HalftoneCover } from "@/components/work/HalftoneCover";

function ProjectLabel({ num, title }: { num: string; title: string }) {
  return (
    <p className="t-micro text-muted">
      <span className="text-accent">Project {num}</span> / {title}
    </p>
  );
}

type Props = {
  project: Project;
  /** 1-based number shown as "01 / ZKR Coffee". */
  index: number;
  layout: "wide" | "split";
  headingLevel?: "h2" | "h3";
  /** On the home page, let visitors brush a cyan halftone print out of the real photograph. */
  interactiveCover?: boolean;
};

/**
 * Two compositions so the pair reads as curated work, not a card grid:
 *  - "wide":  full-width cover, text in columns underneath.
 *  - "split": oversized title left, cover right.
 */
export function FeaturedProject({
  project,
  index,
  layout,
  headingLevel = "h3",
  interactiveCover = false,
}: Props) {
  const Heading = headingLevel;
  const { cover } = resolveProjectImages(project);
  const href = `/work/${project.slug}`;
  const num = String(index).padStart(2, "0");
  const fallback = { index: num, category: project.category, hint: `public/projects/${project.slug}/cover.webp` };

  const specs = [
    { label: "Role", value: project.role?.join(" · ") ?? null },
    { label: "Stack", value: project.stack.length ? project.stack.join(" · ") : null },
    { label: "Status", value: project.status },
  ];

  const cta = (
    <Link href={href} className="u-link group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold">
      View case study<span className="sr-only"> for {project.title}</span>
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
    </Link>
  );

  // The cover is a link too (mouse users); keyboard/AT users get the text link, so this one is skipped.
  const coverLink = (aspect: string, sizes: string, interactive = false) => (
    <Link href={href} tabIndex={-1} aria-hidden className="group relative block">
      <div className={cn("relative overflow-hidden", aspect)}>
        <CoverImage image={cover} fallback={fallback} aspect="h-full w-full" sizes={sizes} />
        {interactive && cover && (
          <HalftoneCover src={cover.src} />
        )}
      </div>
    </Link>
  );

  const titleCls = cn(
    layout === "wide" ? "text-[clamp(2.4rem,5.6vw,5rem)]" : "text-[clamp(2.4rem,4.8vw,4.25rem)]",
    "font-display leading-[0.96]"
  );

  if (layout === "wide") {
    return (
      <article aria-labelledby={`p-${project.slug}`}>
        <ProjectLabel num={num} title={project.title} />
        <Reveal className="mt-5">
          {coverLink("aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1]", "(min-width: 1536px) 1408px, (min-width: 1280px) 1216px, 100vw", interactiveCover)}
        </Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Heading id={`p-${project.slug}`} className={titleCls}>
              {project.title}
            </Heading>
            <p className="t-micro mt-4 text-muted">{project.category}</p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4">
            <p className="max-w-[44ch] text-lg leading-relaxed text-fg/85">{project.description}</p>
            <div className="mt-6">{cta}</div>
          </Reveal>
          <Reveal delay={0.16} className="lg:col-span-3">
            <SpecList items={specs} />
          </Reveal>
        </div>
      </article>
    );
  }

  return (
    <article aria-labelledby={`p-${project.slug}`} className="grid items-end gap-12 lg:grid-cols-12 lg:gap-14">
      <div className="order-2 lg:order-1 lg:col-span-5">
        <ProjectLabel num={num} title={project.title} />
        <Reveal>
          <Heading id={`p-${project.slug}`} className={cn(titleCls, "mt-6")}>
            {project.title}
          </Heading>
          <p className="t-micro mt-4 text-muted">{project.category}</p>
          <p className="mt-8 max-w-[44ch] text-lg leading-relaxed text-fg/85">{project.description}</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 max-w-md">
          <SpecList items={specs} />
          <div className="mt-6">{cta}</div>
        </Reveal>
      </div>
      <Reveal className="order-1 lg:order-2 lg:col-span-7">
        {coverLink("aspect-[16/10]", "(min-width: 1280px) 700px, (min-width: 1024px) 58vw, 100vw")}
      </Reveal>
    </article>
  );
}
