# ZKR Company — Design Direction

Source of truth for the visual system. Updated 2026-12-26 for the dark-first
redesign of the homepage and `/projects`.

## 1. Project, brand, audience, purpose

- **Project:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS
  v3.4 + `next/font/google` (Cormorant Garamond display, Manrope UI). Two
  statically prerendered routes: `/` and `/projects`. No UI kit, no animation
  library, no backend.
- **Brand:** ZKR Company — independent technology and software development brand
  by Zakariaa Adli. Calm, editorial, confident; a small studio with a sharp eye,
  not a generic SaaS company.
- **Audience:** Founders and teams looking for a website, web application or
  digital product; peers reviewing real shipped work. Mostly on mobile first,
  then desktop.
- **Purpose:** Homepage → trust in the craft, then start a project or browse
  work. `/projects` → prove real, live products exist, then visit them or get in
  touch.

## 2. Creative direction

- **Feeling:** An after-hours gallery — warm charcoal walls, ivory captions, and
  photographs lit from within. Quiet, cinematic, confident.
- **Dark-first, not an inverted light theme:** Light surfaces are not the base
  flipped to grey-black. Surfaces, text, borders, actions and scrims were
  re-derived for a dark canvas: one warm charcoal ramp, soft ivory hierarchy,
  near-black image wells, and a single light action plate.
- **Concept:** "Photography is the only saturated colour." Everything around the
  imagery is neutral and typographic; the light-painting photographs and real
  project screenshots carry all the chroma.
- **Fonts:** Cormorant Garamond (display, 400–600 incl. italic) for editorial
  voice; Manrope (400–800) for clear, modern interface copy. Unchanged from the
  established identity.
- **Composition:** One wide content shell (`max-w-shell`, 88rem) with 24px
  mobile / 32px desktop gutters. Homepage stays exactly three movements:
  full-bleed hero card, editorial split, closing CTA card. `/projects` reuses
  the shell, radii and type: one lead feature followed by an unboxed two-column
  editorial index.
- **Signature element:** Rounded photographic frames (`rounded-xl`, 24px,
  1px hairline border) with bottom-anchored white serif headlines on the hero,
  supported by a positioned warm-black scrim (never a flat black veil).
- **Motion:** Restrained, load-only entrance for the hero and the `/projects`
  header (opacity + 12px rise, ease-out, 100ms stagger). Interaction feedback
  stays on colour/underline transitions. Full `prefers-reduced-motion` support.

## 3. Color tokens

Tokens are defined once as CSS custom properties in `app/globals.css` and exposed
to Tailwind in `tailwind.config.ts`. Components reference semantic roles only —
never raw hex values, and never Tailwind `neutral-*` / `white` / `black` for UI
chrome. White on photography is expressed through the `on-photo*` and overlay
variables.

### Primitives — one warm charcoal ramp

| Primitive | Value | Note |
| --- | --- | --- |
| `--zkr-charcoal-950` | `#0b0a09` | Deepest well (image fallback) |
| `--zkr-charcoal-900` | `#12100e` | Page surface |
| `--zkr-charcoal-800` | `#1b1815` | Raised surface (chips, tile, hover fills) |
| `--zkr-charcoal-700` | `#332e28` | Hairline |
| `--zkr-charcoal-600` | `#706557` | Strong control border |
| `--zkr-charcoal-300` | `#a2988b` | Muted text |
| `--zkr-charcoal-200` | `#c8bfb2` | Secondary text |
| `--zkr-ivory-50` | `#f4efe6` | Primary text and action fill |
| `--zkr-ivory-0` | `#ffffff` | Action hover, on-photo text |

### Semantic roles — measured contrast

| Token | Value | Role | Measured contrast |
| --- | --- | --- | --- |
| `--color-surface` | `#12100e` | Page background | — |
| `--color-surface-raised` | `#1b1815` | Chips, brand tile, quiet hover fills | — |
| `--color-surface-sunken` | `#0b0a09` | Image wells / fallbacks | — |
| `--color-fg` | `#f4efe6` | Headings, primary text, focus ring | 16.58:1 on surface; 15.43:1 on raised; 17.27:1 on sunken |
| `--color-fg-secondary` | `#c8bfb2` | Body paragraphs, links, tag text | 10.44:1 on surface; 9.72:1 on raised |
| `--color-fg-muted` | `#a2988b` | Metadata, captions, footer copy | 6.69:1 on surface; 6.23:1 on raised; 6.97:1 on sunken |
| `--color-action` | `#f4efe6` | Primary button fill (the only filled control) | — |
| `--color-action-hover` | `#ffffff` | Primary button hover fill | — |
| `--color-on-action` | `#12100e` | Text/icon on primary buttons | 16.58:1 on action; 18.98:1 on hover |
| `--color-line` | `#332e28` | Hairline borders and dividers | 1.41:1 on surface (decorative) |
| `--color-line-strong` | `#706557` | Control outlines (brand tile, menu button) | 3.33:1 on surface; 3.10:1 on raised (non-text ≥ 3:1) |
| `--color-on-photo` | `#ffffff` | Headlines and outline-button text on photography | see scrims below |
| `--color-on-photo-muted` | `rgb(255 255 255 / 0.9)` | Paragraph text on photography | see scrims below |
| `--color-on-photo-line` | `rgb(255 255 255 / 0.42)` | Outline-button border on photography | decorative |

All values measured with the WCAG sRGB relative-luminance formula.

### Photo scrims

One warm-black hue (`--overlay-rgb: 10 9 8`) composed only by alpha.

- **Mobile hero (`< 640px`):** vertical gradient in the lower text zone, from
  `0.94` at the bottom through `0.82` at 34%, `0.66` at 50%, `0.48` at 64% to
  `0` at 100%, leaving the top of the crop untouched.
- **`sm+` hero:** left-to-right gradient from `0.84` at 0% through `0.72` at
  26%, `0.58` at 46%, `0.34` at 62%, `0.16` at 72% to `0` at 82%, plus a short
  bottom lift (`0.62` → `0` over the bottom 60%). The right side of the
  photograph stays vivid.
- **Closing CTA:** radial ellipse centred on the copy (`0.88` core → `0.04`
  edge) so the centred text sits on a calm pool while the painting stays visible
  around it.
- **Photo buttons:** `.btn-outline-photo` uses a `0.28` warm-black fill with a
  `0.42` white hairline; `.btn-primary` switches to the ivory action plate.

Worst-case pure-white text measured against actual rendered pixels behind text
lines (final production build, 2026-12-26):

| Region | Desktop 1440px | Tablet 768px | Mobile 390px |
| --- | --- | --- | --- |
| Hero `h1` (large text, ≥ 3:1) | worst 6.01:1 | worst 3.37:1 | worst 9.49:1 |
| Hero paragraph (≥ 4.5:1) | worst 10.40:1 | worst 7.89:1 | worst 7.57:1 |
| Closing CTA `h2` (≥ 3:1) | worst 12.91:1 | worst 13.56:1 | worst 17.14:1 |
| Closing CTA paragraph (≥ 4.5:1) | worst 14.37:1 | worst 12.92:1 | worst 14.64:1 |

Zero sampled pixels fall below the applicable threshold in any region.

## 4. Type scale

| Role | Family | Size / leading |
| --- | --- | --- |
| Homepage hero h1 | Cormorant Garamond 500 | 44px mobile → 60px `sm` → 72px `lg`, leading 0.98 / 0.95 |
| Page h1 (`/projects`) | Cormorant Garamond 500 | 48px mobile → 60px `sm` → 72px `lg`, leading 0.98 |
| Section h2 | Cormorant Garamond 500 | 36px mobile → 48px `sm` (→ 60px `lg` for closing CTA), leading 1.05 |
| Lead project h2 | Cormorant Garamond 500 | 36px → 48px `sm`, leading 1.05 |
| Grid project h2 | Cormorant Garamond 500 | 30px → 36px `sm`, leading 1.08 |
| Lead paragraph | Manrope 400 | 16px mobile → 18px `sm`, leading 1.625 |
| Body | Manrope 400 | 16px, leading 1.625 |
| UI / buttons | Manrope 600 | 14px, tracking normal |
| Tags / meta | Manrope 500–600 | 12–14px |

## 5. Layout & shape

- Shell: `max-w-shell` (88rem), gutters `px-6` / `lg:px-8`.
- Navbar: 64px sticky, solid `bg-surface` with a bottom hairline — no blur or
  glass effect.
- Radii (Tailwind keys in `tailwind.config.ts`): `rounded-xl` 24px for media
  frames and cards, `rounded-lg` 20px (buttons via the `.btn` primitive),
  `rounded-sm` 12px for the brand tile and skip link, `rounded-full` for tags.
- Spacing rhythm: 4/6/8/12/16/20/24 Tailwind steps; section padding
  `py-20 lg:py-24`, closing CTA `pb-20 lg:pb-24`.
- Hero card: content in normal flow with `min-height` (540px mobile → 560px
  `sm` → 600px `lg`), never absolutely positioned over a fixed-height frame —
  the card grows if text wraps more (narrow phones, zoom).
- Project covers: unboxed 16:10 `next/image` frames (24px radius, hairline
  border) on `bg-surface-sunken`; lead project full width, remaining four in a
  two-column grid at `md+`.
- Touch targets: ≥ 44px for every link/button; ≥ 48px for primary actions.

## 6. Brand mark

Uses the official ZKR symbol only (`public/logo/zkr-symbol-pure-white.svg`,
copied from the ZKR Logo Asset Pack, geometry identical to `zkr-icon-512.png`).
On the dark canvas it sits in a 40px raised charcoal tile (`rounded-sm`, 12px
radius, `border-line-strong`) with a 28px mark and the asset's built-in clear
space; wordmark "ZKR Company" in Manrope 600. The wordmark is hidden below
`sm` (640px) to keep the mobile header uncluttered next to the primary action
and menu button. The README header uses the asset pack's pure-white-on-dark
symbol PNG (`public/logo/zkr-pure-white-on-dark.png`).

## 7. Motion

- Curve: `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out). Duration 480ms for
  entrances, distance 12px.
- Hero: h1 → paragraph → actions, 0 / 100 / 200ms delay, `opacity 0→1`,
  `translateY(12px→0)`. Transform/opacity only, no layout shift.
- `/projects`: page header title + intro share the same entrance; body content
  is static.
- Hover: colour transitions 150–200ms; underline retract 300ms; outline photo
  button lightens by alpha; no scale/parallax.
- `prefers-reduced-motion: reduce`: entrance animations are not applied at all;
  global transition/animation durations collapse and smooth scroll is disabled.

## 8. Anti-patterns (do not introduce)

- Glows, neon accents, gradient text, glassmorphism, blurred translucent
  headers, or a second saturated accent competing with the photography.
- A plain inverted light theme (flat `#000`, hard white borders, grey body copy
  with weak hierarchy).
- Flat black veils over whole photographs; darkening the side of an image that
  has no text on it.
- Absolute-positioned overlay copy inside fixed-height, `overflow-hidden` frames.
- Card trios, boxed cards inside cards, dashboard-style stat tiles, shadow-heavy
  SaaS surfaces.
- Invented clients, testimonials, metrics, awards, partnerships or screenshots;
  demo and concept projects must stay clearly labelled.
- "What we build" style service-list sections; the homepage stays three
  movements.
- Uppercase tracked eyebrows, numbered project markers, monospace labels.
- New dependencies for animation, carousels or icons.

## 9. Verified project facts (for `/projects`)

All five entries are real, public, non-fork repositories under `Zakariaa-Adli`
with live deployments returning HTTP 200 on 2026-12-26. Covers are real
screenshots of each live site.

| Project | Category | Stack | Live | Source |
| --- | --- | --- | --- | --- |
| ZKR Estate | Real-estate platform | Next.js, TypeScript, Prisma, PostgreSQL, Auth.js, Tailwind CSS | zkr-estate.vercel.app | github.com/Zakariaa-Adli/ZKR-Estate |
| ZKR Store | E-commerce demo (unpaid demo checkout) | Next.js, TypeScript, Prisma, PostgreSQL, NextAuth, Tailwind CSS | zkr-ecommerce.vercel.app | github.com/Zakariaa-Adli/ZKR-Ecommerce |
| ZKR Resume | Resume builder demo (browser-only, no backend) | Next.js, TypeScript, Tailwind CSS, Zustand, Radix UI | zkr-resumeai.vercel.app | github.com/Zakariaa-Adli/ZKRresumeai |
| ZKR Coffee | Coffee brand · Website | React, Vite, TypeScript, Tailwind CSS | zkrcoffee.vercel.app | github.com/Zakariaa-Adli/ZKRCoffee |
| ZKR Festival | Festival concept · Website (fictional festival, portfolio piece) | React, Vite, TypeScript, Tailwind CSS | zkrfestival.vercel.app | github.com/Zakariaa-Adli/ZKRFestival |

Sources: the project repositories' own READMEs and GitHub metadata, the local
`Documents/ZKR-Estate` and `Documents/ZKR-Ecommerce` checkouts, and the live
page titles. The older README in git history (listing only Coffee and Festival)
and the removed multi-page layout are superseded by this implementation.
