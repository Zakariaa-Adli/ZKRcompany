# ZKR — Design audit & direction

## Baseline audit (before redesign)

**Architecture.** Next.js 16.2.10 (App Router, Turbopack), React 19.2.4, Tailwind 3.4, TypeScript, self-hosted Archivo (variable weight + width) and DM Mono via `next/font`. Static prerendering for all pages; `/api/contact` route delivers through Resend when `RESEND_API_KEY` is configured. No animation library.

**Routes.** `/`, `/work`, `/work/[slug]` (`zkr-coffee`, `zkr-festival`), `/services`, `/pricing`, `/about`, `/contact`, `/privacy`, `/terms`, plus sitemap, robots and generated OpenGraph/Twitter images.

**Strengths worth preserving.**
- Honest content discipline (`lib/content.ts`, `lib/projects.ts`): no invented metrics, clients or testimonials; `TODO(zakariaa)` markers stay hidden in production.
- Real assets: the ZKR cyan/white monogram (`public/zkr.jpg`), the electric-blue branching hero photograph with two red embers (`public/hero/`), the founder portrait, and real screenshots for both case studies.
- Solid engineering: self-hosted fonts, build-time image dimension resolution, accessible mobile menu with focus trap, native `<details>` FAQ, accessible contact form with field errors and mailto fallback, rate limiting and honeypot.
- Archivo's variable width axis gives display type a distinctive voice.

**Design weaknesses.**
- A single fixed viewport photograph sat behind every page under a scroll-driven veil, making body copy muddy and hiding the photo's best detail.
- The hero was a left-aligned headline over that wallpaper; no composed art direction or focal relationship between type and image.
- Template chrome repeated across sections: uppercase mono `01 / Work` eyebrows, numbered rows on non-sequences, `·` meta strings, arrows appended to most links, hairline boxes everywhere.
- Zero motion: no entrance, scroll or interaction feedback anywhere on the site.
- Action red `#c8372b` was slightly under 4.5:1 contrast with white text.

## Final design direction — "the direct line"

ZKR is one independent developer (Zakariaa Adli, Casablanca) who handles design, code and deployment personally. The identity is built around that single direct line, echoed by the branching current in the hero photograph and the cyan stroke in the ZKR mark.

- **Palette (from the logo + photograph):** ink `#07111C`, raised `#0E1C2B`, icy paper `#F0F5F8`, cyan current `#38D3E8`, one signal red `#C43024` (5.3:1 with white). Dark-first, with a complete light theme.
- **Typography:** Archivo variable (weight + width) for display, 100% width for body; DM Mono only for genuine technical metadata (coordinates, stack, figure numbers). Sentence case for labels; numbers reserved for real sequences.
- **Layout:** asymmetric editorial composition, 8px-based spacing, one shared alignment axis between navbar, hero and sections. The hero photograph is contained in the Hero section (never fixed) with a directional scrim; a single cyan hairline and a red node connect the headline to the photograph.
- **Motion language:** one orchestrated headline entrance, calm one-shot scroll fades, a restrained magnetic primary CTA, and one signature interactive moment on the featured project cover. No looping decoration, no blur/glassmorphism, no purple gradients, no 3D. Everything respects `prefers-reduced-motion` and keeps content visible on first paint.

## React Bits components integrated

All vendored in `components/react-bits/` from the free registry (`TS-TW` variants), with the upstream license notice retained.

| Component | File | Purpose |
|---|---|---|
| `SplitText` | `SplitText/SplitText.tsx` | Hero headline word entrance (GSAP). Modified locally so the server-rendered text is never hidden before animation. |
| `FadeContent` | `FadeContent/FadeContent.tsx` | Shared one-shot scroll reveal via `components/ui/Reveal.tsx`. Modified locally to animate `opacity` rather than `autoAlpha` so offscreen content stays in the accessibility tree. |
| `Magnet` | `Magnet/Magnet.tsx` | Primary CTA micro-interaction, desktop fine-pointer only. |
| `HalftoneReveal` | `HalftoneReveal/HalftoneReveal.tsx` | Interactive cyan halftone print brushed out of the ZKR Coffee cover on hover; real `<Image>` underneath as fallback. |
| `Noise` | `Noise.tsx`, `Noise.css` | Static 35mm grain over the hero photograph (`fps={0}`, no animation loop). |

Dependencies added: `gsap@^3.13.0`, `@gsap/react@^2.1.2`.
