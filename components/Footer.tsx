import Link from "next/link";
import { Mail } from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { GithubIcon } from "@/components/icons/GithubIcon";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-shell px-6 py-12 lg:px-8 lg:py-16">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <BrandLogo />
            <p className="max-w-[15rem] text-sm leading-relaxed text-fg-muted sm:max-w-none">
              Independent technology and software development
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link
              href="mailto:zakariaaadli@gmail.com"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
            >
              <Mail className="h-4 w-4" aria-hidden />
              Email
            </Link>
            <Link
              href="https://github.com/Zakariaa-Adli"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
            >
              <GithubIcon className="h-4 w-4 shrink-0" />
              GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-1 border-t border-line pt-5 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p>© {new Date().getFullYear()} ZKR Company — Zakariaa Adli</p>
          <p>
            <a
              href="mailto:zakariaaadli@gmail.com"
              className="inline-flex min-h-11 items-center transition-colors hover:text-fg"
            >
              zakariaaadli@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
