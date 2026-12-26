import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { GithubIcon } from "@/components/icons/GithubIcon";

export function Hero() {
  return (
    <section className="mx-auto max-w-shell px-6 pt-6 lg:px-8 lg:pt-8">
      <div className="relative isolate flex min-h-[540px] overflow-hidden rounded-xl border border-line bg-surface-sunken sm:min-h-[560px] lg:min-h-[600px]">
        <Image
          src="/assets/section1.jpg"
          alt=""
          width={7008}
          height={4095}
          priority
          sizes="(min-width: 1440px) 1344px, (min-width: 1024px) calc(100vw - 64px), calc(100vw - 48px)"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_50%] sm:object-center"
        />
        <div aria-hidden className="hero-scrim absolute inset-0 -z-10" />

        <div className="relative flex w-full flex-col justify-end px-6 pb-8 pt-20 sm:px-10 sm:pb-12 sm:pt-24 lg:px-16 lg:pb-16 lg:pt-28">
          <h1 className="enter-rise max-w-3xl text-[2.75rem] leading-[0.98] text-on-photo sm:text-6xl sm:leading-[0.95] lg:text-7xl">
            Software and design, built as one.
          </h1>
          <p
            className="enter-rise mt-5 max-w-xl text-base leading-relaxed text-on-photo-muted sm:mt-6 sm:text-lg"
            style={{ "--enter-delay": "100ms" } as CSSProperties}
          >
            ZKR Company is an independent technology and software development brand.
            We build web experiences and digital products that feel considered from
            the first line of code to the final pixel.
          </p>
          <div
            className="enter-rise mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center sm:mt-10 sm:gap-4"
            style={{ "--enter-delay": "200ms" } as CSSProperties}
          >
            <Link
              href="mailto:zakariaaadli@gmail.com"
              className="btn btn-primary w-full min-[420px]:w-auto"
            >
              Start a project
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="https://github.com/Zakariaa-Adli"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-photo w-full min-[420px]:w-auto"
            >
              GitHub
              <GithubIcon className="h-4 w-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
