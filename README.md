# ZKR Company

Creative software development brand of Zakariaa Adli — websites, web applications,
e-commerce platforms, SaaS products, business systems and interactive digital
experiences, designed and built directly from Casablanca for clients worldwide.

![ZKR Company](public/logo/zkr-pure-white-on-dark.png)

## What this site is

A single-page, highly animated brand experience built around a living silk canvas.
All five featured projects are real, public repositories under `Zakariaa-Adli` with
live deployments; demos and concepts are labelled honestly. No invented clients,
testimonials, metrics or employees.

## Technologies

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS 3 with semantic CSS custom properties
- Self-hosted Archivo (variable weight + width) and DM Mono via `next/font`
- React Bits free components (vendored in `components/react-bits/`)
- GSAP + `@gsap/react` for typography and scroll choreography
- Resend for `/api/contact` delivery (optional; see `.env.example`)

## Project structure

```
app/
  layout.tsx          fonts, metadata, theme script, SilkCanvas
  page.tsx            full brand experience composition
  globals.css         design tokens, silk veil, interaction primitives
  api/contact/route.ts  validated Resend delivery + rate limiting + honeypot
  robots.ts, sitemap.ts
components/
  brand/SilkCanvas.tsx     ZKR-tuned React Bits Silk background
  react-bits/              vendored free React Bits components + license notices
  ui/                      Container, Button, Reveal, SectionHeading, ThemeToggle
  work/ProjectCover.tsx    FocusLens / GlareHover / plain image fallbacks
  sections/                Hero, About, WhatWeBuild, Capabilities,
                           FeaturedWork, Process, WhyZKR, Contact
lib/
  content.ts          honest brand copy, services, capabilities, process
  projects.ts         five verified projects with live and source URLs
DESIGN.md             creative direction, tokens, motion, verified facts
public/
  logo/               official ZKR symbol assets
  founder/            founder portrait
  projects/           real project screenshots
```

## React Bits components used

All from the official **free** registry (`TS-TW` variants); upstream license notices
are retained in each vendored file.

| Component | Purpose |
| --- | --- |
| `Silk` | Foundational draped-satin animated background (`speed 0.7`, `dpr 1`, reduced-motion aware) |
| `SplitText` | Hero, Capabilities and Contact headline word entrances |
| `AnimatedContent` | Staggered mount and directional scroll entrances |
| `FadeContent` | Calm one-shot scroll fades |
| `Magnet` | Subtle magnetic pull on primary CTA (fine pointer only) |
| `GlareHover` | Light sweep on primary CTA and project covers |
| `FocusLens` | Interactive magnifier to inspect the lead project's real screenshot |

**Licensing note:** `Silk Waves` (`pro.reactbits.dev/docs/components/silk-waves`) is a
React Bits **Pro** component and is not available under this project's license. The
official free `Silk` component (`reactbits.dev/backgrounds/silk`) is used as the
closest licensed alternative; no restricted Pro source was copied.

## Animation architecture

- **Living canvas:** `Silk` runs one WebGL2 field, pauses off-screen / hidden-tab /
  reduced-motion, caps DPR at 1, and responds gently to pointer movement without
  intercepting controls. A CSS satin fallback covers browsers without WebGL2.
- **Entrances:** one orchestrated hero sequence (`SplitText` + `AnimatedContent`),
  then one-shot scroll reveals (`FadeContent` / `AnimatedContent`) with no blur loops.
- **Interaction:** `Magnet` + `GlareHover` on CTAs, `FocusLens` on the lead cover,
  interactive What We Build index and keyboard-accessible Process tablist.
- **Accessibility:** `prefers-reduced-motion` disables continuous and entrance motion;
  all content is visible on first paint and without JavaScript.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

To enable contact email delivery, copy `.env.example` to `.env.local` and set
`RESEND_API_KEY`. Without it the form explicitly reports that the message was **not**
sent and offers a direct email / pre-filled mailto fallback.
