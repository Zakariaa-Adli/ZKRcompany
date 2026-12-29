import { cn } from "@/lib/utils";

/** Editorial section heading with one short current mark — no numbered eyebrows. */
export function SectionHeading({
  id,
  label,
  title,
  description,
  className,
}: {
  id?: string;
  label?: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
}) {
  const Heading = id ? "h2" : "h3";
  return (
    <div className={cn("max-w-3xl", className)}>
      {label && (
        <p className="mb-6 flex items-center gap-3 text-[13px] text-muted">
          <span className="inline-block h-px w-8 bg-current" aria-hidden />
          <span>{label}</span>
        </p>
      )}
      <Heading id={id} className="text-[clamp(2.35rem,5.2vw,4.5rem)] leading-[1.02]">
        {title}
      </Heading>
      {description && <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-muted">{description}</p>}
    </div>
  );
}
