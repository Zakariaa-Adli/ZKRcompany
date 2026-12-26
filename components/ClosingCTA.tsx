import Image from "next/image";
import Link from "next/link";

export function ClosingCTA() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-shell px-6 pb-20 lg:px-8 lg:pb-24"
    >
      <div className="relative isolate flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-xl border border-line bg-surface-sunken px-6 py-16 text-center text-on-photo sm:px-12 lg:min-h-[520px]">
        <Image
          src="/assets/hero.jpg"
          alt=""
          width={4608}
          height={3290}
          sizes="(min-width: 1440px) 1344px, (min-width: 1024px) calc(100vw - 64px), calc(100vw - 48px)"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          loading="lazy"
        />
        <div aria-hidden className="cta-scrim absolute inset-0 -z-10" />

        <h2 className="max-w-2xl text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
          Have a project in mind?
        </h2>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-on-photo-muted sm:mt-6">
          Tell us what you want to build. We will work with you to make it happen.
        </p>
        <Link
          href="mailto:zakariaaadli@gmail.com"
          className="btn btn-primary mt-8 sm:mt-10"
        >
          Start a project
        </Link>
      </div>
    </section>
  );
}
