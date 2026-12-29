import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { navLinks, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-fg/15 bg-[rgb(var(--scrim)/0.25)]">
      <Container className="py-14 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <Image src="/logo/zkr-symbol-pure-white.svg" alt="" width={32} height={32} />
              <span className="text-[18px] font-semibold tracking-tight [font-stretch:120%]">{site.name}</span>
            </div>
            <p className="mt-5 max-w-[42ch] text-[15px] leading-relaxed text-muted">
              Creative software development by {site.founder}. Websites, web applications and custom digital products,
              designed and built directly.
            </p>
            <a href={`mailto:${site.email}`} className="u-link mt-6 inline-flex min-h-11 items-center text-[15px] font-medium">
              {site.email}
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-4">
            <p className="t-mono mb-4 text-muted">Navigate</p>
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-10 items-center text-[15px] text-muted hover:text-fg">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="t-mono mb-4 text-muted">Elsewhere</p>
            <ul className="flex flex-col gap-1">
              <li>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-[15px] text-muted hover:text-fg">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={site.twitter} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-[15px] text-muted hover:text-fg">
                  X / Twitter
                </a>
              </li>
              <li>
                <a href={site.portfolioUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-[15px] text-muted hover:text-fg">
                  Portfolio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-fg/10 pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name} — {site.founder}</p>
          <p>{site.region}</p>
        </div>
      </Container>
    </footer>
  );
}
