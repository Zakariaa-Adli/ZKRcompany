import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { ClosingCTA } from "@/components/ClosingCTA";
import { Footer } from "@/components/Footer";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { Navbar } from "@/components/Navbar";
import { featuredProject, moreProjects, type Project } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Five live projects by ZKR Company: ZKR Estate, ZKR Store, ZKR Resume, ZKR Coffee and ZKR Festival — visit each site or read its source.",
  alternates: {
    canonical: "/projects",
  },
};

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary"
      >
        Visit site
        <ArrowUpRight className="h-4 w-4" aria-hidden />
        <span className="sr-only">
          for {project.title} (opens in a new tab)
        </span>
      </a>
      <a
        href={project.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-fg-secondary transition-colors hover:text-fg"
      >
        <GithubIcon className="h-4 w-4 shrink-0" />
        <span className="u-link">Source</span>
        <span className="sr-only">
          for {project.title} (opens in a new tab)
        </span>
      </a>
    </div>
  );
}

function StackTags({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={`${project.title} technology`}>
      {project.stack.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectEntry({ project }: { project: Project }) {
  const headingId = `project-${project.slug}`;

  return (
    <article aria-labelledby={headingId} className="flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface-sunken">
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          sizes="(min-width: 1440px) 640px, (min-width: 768px) calc(50vw - 44px), calc(100vw - 48px)"
          className="object-cover"
        />
      </div>

      <p className="mt-6 text-sm font-medium text-fg-muted">{project.category}</p>
      <h2 id={headingId} className="mt-2 text-3xl leading-[1.08] sm:text-4xl">
        {project.title}
      </h2>
      <p className="mt-3 max-w-lg text-base leading-relaxed text-fg-secondary">
        {project.description}
      </p>

      <div className="mt-auto pt-6">
        <StackTags project={project} />
        <div className="mt-6">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const lead = featuredProject;

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <section className="mx-auto max-w-shell px-6 pt-12 sm:pt-16 lg:px-8 lg:pt-20">
          <div className="max-w-3xl">
            <h1 className="enter-rise text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
              Selected projects.
            </h1>
            <p
              className="enter-rise mt-6 max-w-xl text-base leading-relaxed text-fg-secondary sm:text-lg"
              style={{ "--enter-delay": "100ms" } as CSSProperties}
            >
              Websites, web applications and digital products designed and built by
              ZKR Company. Each one is live — visit the site or read the source.
            </p>
          </div>
        </section>

        {lead ? (
          <section
            aria-labelledby={`project-${lead.slug}`}
            className="mx-auto max-w-shell px-6 pt-12 sm:pt-14 lg:px-8 lg:pt-16"
          >
            <article>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface-sunken">
                <Image
                  src={lead.cover}
                  alt={lead.coverAlt}
                  fill
                  priority
                  sizes="(min-width: 1440px) 1344px, calc(100vw - 48px)"
                  className="object-cover"
                />
              </div>

              <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-start lg:gap-10">
                <div className="lg:col-span-7">
                  <p className="text-sm font-medium text-fg-muted">{lead.category}</p>
                  <h2
                    id={`project-${lead.slug}`}
                    className="mt-2 text-4xl leading-[1.05] sm:text-5xl"
                  >
                    {lead.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-secondary sm:text-lg">
                    {lead.description}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
                  <StackTags project={lead} />
                  <ProjectLinks project={lead} />
                </div>
              </div>
            </article>
          </section>
        ) : null}

        <section
          aria-label="More projects"
          className="mx-auto max-w-shell px-6 py-16 sm:py-20 lg:px-8 lg:py-24"
        >
          <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-16 lg:gap-y-20">
            {moreProjects.map((project) => (
              <ProjectEntry key={project.slug} project={project} />
            ))}
          </div>
        </section>

        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
