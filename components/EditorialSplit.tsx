import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function EditorialSplit() {
  return (
    <section
      id="about"
      className="mx-auto max-w-shell px-6 py-20 lg:px-8 lg:py-24"
    >
      <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-xl border border-line bg-surface-sunken">
          <Image
            src="/assets/section2.jpg"
            alt="A concrete wall catching warm sunlight against a deep blue sky."
            width={6240}
            height={4160}
            sizes="(min-width: 1024px) 640px, calc(100vw - 48px)"
            className="h-[360px] w-full object-cover sm:h-[420px] lg:h-[520px]"
            loading="lazy"
          />
        </div>

        <div className="flex flex-col items-start gap-6">
          <h2 className="text-4xl leading-[1.05] sm:text-5xl">
            We build software that holds together.
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-fg-secondary">
            ZKR Company develops websites, web applications, and digital products.
            Every project starts with understanding the problem, then follows a
            clear path from design to deployment — working directly with you.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="mailto:zakariaaadli@gmail.com" className="btn btn-primary">
              Get in touch
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
