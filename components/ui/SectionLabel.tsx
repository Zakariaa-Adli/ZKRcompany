import { cn } from "@/lib/utils";

/** Quiet section kicker with a short cyan current mark. Used only where it helps reading. */
export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string; index?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-[13px] text-muted", className)}>
      <span className="inline-block h-px w-7 bg-accent" aria-hidden />
      <span>{children}</span>
    </p>
  );
}
