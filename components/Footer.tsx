import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PortfolioLink } from "@/components/ui/PortfolioLink";
import { navLinks, site } from "@/lib/content";

const iconLink =
  "flex h-11 w-11 items-center justify-center rounded-sm border border-fg/25 text-muted transition-colors hover:border-accent hover:text-accent";

export function Footer() {
  return (
    <footer className="mt-8 border-t border-fg/10 bg-surface/60">
      <Container className="py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="font-display text-[clamp(4rem,12vw,9rem)] font-semibold leading-[0.8] tracking-[-0.06em] [font-stretch:125%]">
              {site.name}
            </p>
            <span className="mt-7 block h-px w-full max-w-sm bg-accent/60" aria-hidden />
            <p className="mt-6 text-lg">{site.founder}</p>
            <p className="text-muted">{site.role} · Casablanca, Morocco</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link href="/contact" className="u-link inline-flex min-h-11 items-center text-[15px] font-semibold">
                Tell me about your project
              </Link>
              <PortfolioLink />
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="t-micro mb-5 text-muted">Navigate</p>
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

          <div className="lg:col-span-2">
            <p className="t-micro mb-5 text-muted">Direct</p>
            <div className="flex items-start gap-3">
              <a href={`mailto:${site.email}`} aria-label="Email" className={iconLink}>
                <Mail className="h-4 w-4" aria-hidden />
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={iconLink}>
                <MessageCircle className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-fg/10 pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name} — {site.founder}</p>
          <p className="flex items-center gap-6">
            <Link href="/privacy" className="inline-flex min-h-10 items-center hover:text-fg">
              Privacy
            </Link>
            <Link href="/terms" className="inline-flex min-h-10 items-center hover:text-fg">
              Terms
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
