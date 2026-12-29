# ZKR Company — Design Direction ("Satin & Current")

Source of truth for the full rebuild. Establishes brand, audience, purpose, tokens,
composition, motion, and anti-patterns before component work.

## 1. Inspection

- **Project:** Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS 3,
  TypeScript, self-hosted Archivo + DM Mono via `next/font`. Static prerendered
  pages plus `/api/contact` (Resend). React Bits free components vendored locally.
- **Brand:** ZKR Company — creative software development brand by Zakariaa Adli,
  based in Casablanca, working worldwide. One person from first sketch to
  deployment, no account managers or hand-offs.
- **Audience:** Founders and teams who want a website, web application, or
  custom digital product built with genuine care; people evaluating whether to
  trust a developer with their product.
- **Purpose:** Convert visitors into project enquiries by proving craft first
  (living brand surface + real shipped work), then making contact effortless.

## 2. Creative direction

- **Feeling:** Tactile confidence — light moving slowly across folded satin.
  The visitor should think, "This is exactly the developer I want building my product."
- **Central concept:** "Software, shaped by hand." The ZKR symbol's cyan stroke
  and the electric-blue light-painting photograph become a living silk field;
  the work sits on it like objects in a gallery, not inside SaaS cards.
- **Differentiator:** A single continuous silk canvas (React Bits `Silk`) is the
  brand's foundational surface, paired with real project screenshots and honest
  first-person positioning. No decorative filler, no fake metrics.
- **Signature element:** Flowing ocean-ink silk with cyan sheen, crossed by one
  thin cyan "current" line that threads through the page.

## 3. Tokens

| Role | Hex | Purpose |
| --- | --- | --- |
| Abyss | `#07141F` | Deepest well / ink |
| Satin | `#0E2A40` | Silk fold base |
| Current | `#58E0EB` | Cyan highlight from the ZKR mark |
| Pearl | `#F0F6F9` | Primary text |
| Mist | `#9CB8CA` | Secondary text (≥ 6:1 on Abyss) |
| Ember | `#C63C2B` | One action colour (≥ 5.4:1 with white) |

UI chrome uses semantic CSS variables (`--fg`, `--muted`, `--current`, `--ember`,
`--scrim`) so dark-first and light mode share one class vocabulary.

**Typography:** Archivo variable (weight + width) for display (118–125% width,
weight 560) and body (100%, weight 400); DM Mono strictly for genuine technical
metadata (stacks, API/layer names, figure numbers). Body measure ≤ 68ch.

**Layout:** 88rem shell, 24px mobile / 32px desktop gutters, asymmetric editorial
splits, 8px spacing rhythm, alternating structural compositions. Touch targets ≥
44px; interactive controls ≥ 48px.

## 4. Motion system

- **Canvas:** React Bits `Silk` — `speed 0.85`, `scale 1.15`, `rotation 12`,
  `dpr 1`, mouse fold response, no click ripple, paused for reduced motion
  and off-screen/hidden tabs (handled internally).
- **Entrances:** `SplitText` hero headline (words, 55ms stagger, 0.58s, ease-out);
  `FadeContent` / `AnimatedContent` one-shot scroll reveals (0.6s, no blur).
- **Interaction:** `Magnet` + `GlareHover` on the primary CTA; `FocusLens` on
  featured project screenshots; interactive process stepper (180–240ms ease-out,
  transform/opacity only).
- **Texture:** static SVG film grain overlay (CSS, no JS or animation loop).
- **Rules:** no blocking loaders, no `scale(0)`, no continuous decorative loops,
  full `prefers-reduced-motion` support, compositor-friendly properties only.

## 5. Anti-patterns (explicitly avoided)

Random purple gradients, glassmorphism, floating circles, generic SaaS card
grids, all-caps tracked eyebrows above every heading, `01 / 02 / 03` on
non-sequential content, meaningless skill percentages, invented clients,
testimonials, revenue or metrics, `→` appended to every link, and the previous
warm-charcoal gallery direction.

## 6. Verified project facts (no inventions)

All five entries are real, public `Zakariaa-Adli` repositories with live
deployments verified 2026-12-26. Demo/concept nature is stated explicitly.

| Project | Category | Stack | Live | Source |
| --- | --- | --- | --- | --- |
| ZKR Estate | Real-estate platform | Next.js, TypeScript, Prisma, PostgreSQL, Auth.js, Tailwind CSS | zkr-estate.vercel.app | github.com/Zakariaa-Adli/ZKR-Estate |
| ZKR Store | E-commerce demo (unpaid demo checkout) | Next.js, TypeScript, Prisma, PostgreSQL, NextAuth, Tailwind CSS | zkr-ecommerce.vercel.app | github.com/Zakariaa-Adli/ZKR-Ecommerce |
| ZKR Resume | Resume builder demo (browser-only, no backend) | Next.js, TypeScript, Tailwind CSS, Zustand, Radix UI | zkr-resumeai.vercel.app | github.com/Zakariaa-Adli/ZKRresumeai |
| ZKR Coffee | Coffee brand · Website | React, Vite, TypeScript, Tailwind CSS | zkrcoffee.vercel.app | github.com/Zakariaa-Adli/ZKRCoffee |
| ZKR Festival | Festival concept · Website (fictional festival, portfolio piece) | React, Vite, TypeScript, Tailwind CSS | zkrfestival.vercel.app | github.com/Zakariaa-Adli/ZKRFestival |

## 7. Licensing note

`Silk Waves` (pro.reactbits.dev/docs/components/silk-waves) is a **React Bits
Pro** component and is not available under this project's license. The official
free `Silk` component (`reactbits.dev/backgrounds/silk`, `Silk-TS-TW`) is used
as the closest licensed alternative; no restricted Pro source was copied.
