"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Magnet from "@/components/react-bits/Magnet/Magnet";
import GlareHover from "@/components/react-bits/GlareHover/GlareHover";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 px-7 text-[15px] font-semibold btn-press";

const variants: Record<Variant, string> = {
  primary: "bg-ember text-white hover:bg-ember/90",
  secondary: "border border-fg/35 text-fg hover:border-current hover:bg-fg hover:text-[#07141f]",
};

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
  external,
  arrow,
  magnetic,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
  arrow?: boolean;
  magnetic?: boolean;
}) {
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const linkProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" aria-hidden />
      )}
    </>
  );

  const button = (
    <GlareHover
      glareColor="#ffffff"
      glareOpacity={variant === "primary" ? 0.32 : 0.12}
      glareAngle={-35}
      glareSize={34}
      variant="streak"
      mode="hover"
      transitionDuration={550}
      borderRadius="3px"
      playOnce={false}
      intro={false}
      className="rounded-sm"
    >
      {external ? (
        <a href={href} {...linkProps} className={cn(base, variants[variant], className)}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={cn(base, variants[variant], className)}>
          {inner}
        </Link>
      )}
    </GlareHover>
  );

  if (magnetic) {
    return (
      <Magnet
        disabled={!finePointer}
        padding={70}
        magnetStrength={2.4}
        maxOffset={9}
        spring={{ stiffness: 220, damping: 18, mass: 0.6 }}
        className="inline-block"
      >
        {button}
      </Magnet>
    );
  }
  return button;
}
