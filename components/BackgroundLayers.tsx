import { getImageProps } from "next/image";

/**
 * Art-directed hero photograph used by the opening scene (and by the
 * sub-pages' quiet header band). Landscape crop ≥768px, portrait crop below,
 * responsive srcset built by next/image. The image is always contained in a
 * positioned section — never fixed to the viewport.
 */
export function HeroPhoto({ className = "" }: { className?: string }) {
  const common = { alt: "", fill: true, sizes: "100vw", priority: true } as const;
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: "/hero/hero.webp" });
  const {
    props: { srcSet: mobile, src, sizes, loading, decoding, fetchPriority },
  } = getImageProps({ ...common, src: "/hero/hero-mobile.webp" });

  return (
    <picture className={className}>
      <source media="(min-width: 768px)" srcSet={desktop} />
      <img
        src={src}
        srcSet={mobile}
        sizes={sizes}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        alt=""
      />
    </picture>
  );
}
