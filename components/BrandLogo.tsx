import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  onClick?: () => void;
};

export function BrandLogo({ onClick }: BrandLogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="ZKR Company — home"
      className="-mx-0.5 inline-flex min-h-11 shrink-0 items-center gap-3 rounded-sm px-0.5"
    >
      <span
        aria-hidden
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-line-strong bg-surface-raised"
      >
        <Image
          src="/logo/zkr-symbol-pure-white.svg"
          alt=""
          width={1024}
          height={1024}
          className="h-7 w-7"
        />
      </span>
      <span className="hidden text-lg font-semibold tracking-tight text-fg sm:block">
        ZKR Company
      </span>
    </Link>
  );
}
