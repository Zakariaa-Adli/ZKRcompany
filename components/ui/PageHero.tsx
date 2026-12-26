import { Container } from "./Container";

/** Editorial page header: short cyan current mark, wide-display headline, calm description. */
export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <header className="border-b border-fg/10 bg-gradient-to-b from-surface/60 to-transparent pb-14 pt-28 sm:pb-20 sm:pt-36">
      <Container>
        <p className="flex items-center gap-3 text-[13px] text-muted">
          <span className="inline-block h-px w-7 bg-accent" aria-hidden />
          <span>{eyebrow}</span>
        </p>
        <h1 className="mt-8 max-w-5xl font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.98]">
          {title}
        </h1>
        {description && <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted">{description}</p>}
      </Container>
    </header>
  );
}
