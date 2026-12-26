<div align="center">
  <img src="public/logo/zkr-pure-white-on-dark.png" alt="ZKR brand symbol" width="88" height="88" />
  <h1>ZKR Company</h1>
  <p>
    <strong>Independent technology and software development brand by Zakariaa Adli.</strong><br />
    Websites, web applications and digital products, built as one.
  </p>
  <p>
    <a href="https://zkrcompany.vercel.app">Live site</a> ·
    <a href="https://github.com/Zakariaa-Adli">GitHub</a> ·
    <a href="mailto:zakariaaadli@gmail.com">zakariaaadli@gmail.com</a>
  </p>
</div>

---

## Project introduction

ZKR Company is the studio site of **Zakariaa Adli**, an independent developer building websites, web applications and digital products. It is a compact, statically prerendered Next.js site with two routes and one visual language:

- **`/`** introduces the studio in three movements — a photographic hero, an editorial statement and a closing contact card.
- **`/projects`** presents five live projects, each linking to its deployment and source repository.

The design is dark-first: warm charcoal surfaces, ivory serif headlines, and real photography as the only saturated colour. The visual system, tokens and measured contrast are documented in [`DESIGN.md`](DESIGN.md).

Content is intentionally factual. Projects listed on `/projects` are real, public repositories with verified live deployments; portfolio demos and concept pieces are labelled as such.

## Screenshots

All images below are real captures of the production build of this repository, stored in [`screenshots/`](screenshots).

<table>
  <tr>
    <td width="70%" valign="top">
      <img src="screenshots/home-desktop.png" alt="ZKR Company homepage on desktop: dark hero card with the headline “Software and design, built as one.” over a light-painting photograph." />
    </td>
    <td width="30%" valign="top">
      <img src="screenshots/home-mobile.png" alt="ZKR Company homepage on a 390px mobile viewport: hero card, Start a project button and menu toggle." />
    </td>
  </tr>
  <tr>
    <td valign="top"><sub>Homepage — desktop (1440 × 900)</sub></td>
    <td valign="top"><sub>Homepage — mobile (390 × 844)</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="70%" valign="top">
      <img src="screenshots/projects-desktop.png" alt="Projects page on desktop: the heading “Selected projects.” above the ZKR Estate lead project cover." />
    </td>
    <td width="30%" valign="top">
      <img src="screenshots/projects-mobile.png" alt="Projects page on a 390px mobile viewport: heading, introduction and the ZKR Estate lead card." />
    </td>
  </tr>
  <tr>
    <td valign="top"><sub>Projects — desktop (1440 × 900)</sub></td>
    <td valign="top"><sub>Projects — mobile (390 × 844)</sub></td>
  </tr>
</table>

More captures in `screenshots/`:

- Homepage full page — [desktop](screenshots/home-desktop-full.png) · [tablet](screenshots/home-tablet-full.png) · [mobile](screenshots/home-mobile-full.png) · [mobile menu open](screenshots/home-mobile-menu.png)
- Projects full page — [desktop](screenshots/projects-desktop-full.png) · [tablet](screenshots/projects-tablet-full.png) · [mobile](screenshots/projects-mobile-full.png)

## Included projects

All five projects are public repositories under `Zakariaa-Adli`; every live URL and source link returned HTTP 200 when verified on 2026-12-26.

| Project | What it is | Stack | Live | Source |
| --- | --- | --- | --- | --- |
| **ZKR Estate** | Full-stack real-estate platform for Morocco: listings, search, direct agent contact and user, agent and admin workspaces in English, French, Arabic and Spanish. | Next.js, TypeScript, Prisma, PostgreSQL, Auth.js, Tailwind CSS | [zkr-estate.vercel.app](https://zkr-estate.vercel.app) | [ZKR-Estate](https://github.com/Zakariaa-Adli/ZKR-Estate) |
| **ZKR Store** | E-commerce portfolio demo: storefront, cart, customer accounts, order tracking and admin panel. Checkout is a clearly labelled unpaid demo order — no real payments are taken. | Next.js, TypeScript, Prisma, PostgreSQL, NextAuth, Tailwind CSS | [zkr-ecommerce.vercel.app](https://zkr-ecommerce.vercel.app) | [ZKR-Ecommerce](https://github.com/Zakariaa-Adli/ZKR-Ecommerce) |
| **ZKR Resume** | Browser-based resume builder demo with six templates, live editing and offline writing tools. Exports PDF, DOCX and JSON; runs entirely in the browser with no account or backend. | Next.js, TypeScript, Tailwind CSS, Zustand, Radix UI | [zkr-resumeai.vercel.app](https://zkr-resumeai.vercel.app) | [ZKRresumeai](https://github.com/Zakariaa-Adli/ZKRresumeai) |
| **ZKR Coffee** | Landing page for ZKR Coffee, a coffee brand in Casablanca: menu, brand story and ordering in a dark, warm-toned page. | React, Vite, TypeScript, Tailwind CSS | [zkrcoffee.vercel.app](https://zkrcoffee.vercel.app) | [ZKRCoffee](https://github.com/Zakariaa-Adli/ZKRCoffee) |
| **ZKR Festival** | Concept website for a fictional music festival — lineup, experience, schedule, tickets and gallery. Built as a front-end portfolio piece. | React, Vite, TypeScript, Tailwind CSS | [zkrfestival.vercel.app](https://zkrfestival.vercel.app) | [ZKRFestival](https://github.com/Zakariaa-Adli/ZKRFestival) |

Project data lives in [`lib/projects.ts`](lib/projects.ts); covers are real screenshots of each live site stored in `public/projects/`.

## Features

- **Two statically prerendered routes** — `/` and `/projects` — generated at build time with no server functions, databases or API routes.
- **Dark-first design system** — semantic tokens defined once in `app/globals.css` and exposed to Tailwind in `tailwind.config.ts`; components use roles such as `surface`, `fg`, `line` and `on-photo` rather than raw colour values.
- **Editorial typography** — Cormorant Garamond for display headlines and Manrope for interface copy, self-hosted through `next/font/google` for zero layout shift.
- **Real project previews** — optimized WebP screenshots served through `next/image` with responsive `sizes`, a priority-loaded hero image and lazy loading below the fold.
- **Accessible navigation** — skip link, one `<h1>` per page, landmark structure, `aria-current="page"` on the active route, an Escape-to-close mobile menu with `aria-expanded` / `aria-controls`, visible focus rings and touch targets of at least 44 px.
- **Restrained, optional motion** — CSS-only entrance for the hero and page heading (opacity + 12 px rise). Under `prefers-reduced-motion: reduce`, entrances are not applied, transitions collapse and smooth scrolling is disabled.
- **Readable type over photography** — scrims are gradients of one warm-black hue composed by alpha; white text over images was pixel-sampled at 1440, 768 and 390 px and passes WCAG AA in every sampled text region (details in `DESIGN.md`).
- **Metadata and sharing** — Next.js Metadata API with per-route titles and descriptions, canonical `/projects`, Open Graph and Twitter cards built on the real hero photograph, and favicons from the official ZKR logo pack.
- **No backend or trackers** — contact actions open the visitor's mail client via `mailto:`; there are no cookies, analytics scripts or environment variables.

## Technology stack

| Area | Choice |
| --- | --- |
| Framework | [Next.js 16.2.10](https://nextjs.org) (App Router, Turbopack) |
| UI | React 19.2.4, TypeScript 5 |
| Styling | Tailwind CSS 3.4 with semantic CSS custom properties |
| Fonts | `next/font/google` — Cormorant Garamond (400–600 + italic), Manrope (400–800) |
| Images | `next/image`, WebP covers and captures |
| Icons | `lucide-react` and a local GitHub SVG component |
| Quality | ESLint 9 with `eslint-config-next`, `tsc --noEmit` |
| Runtime | Node.js ≥ 20.9.0, npm |

There is no UI kit, CSS-in-JS library or animation library in the implementation.

## Project structure

```text
.
├─ app/
│  ├─ globals.css           # design tokens, primitives, scrims and motion rules
│  ├─ layout.tsx            # fonts, metadata, skip link
│  ├─ page.tsx              # homepage route
│  └─ projects/page.tsx     # /projects route and metadata
├─ components/
│  ├─ BrandLogo.tsx         # official ZKR symbol + wordmark
│  ├─ Navbar.tsx            # sticky header and mobile menu
│  ├─ Hero.tsx              # homepage hero card
│  ├─ EditorialSplit.tsx    # homepage statement section
│  ├─ ClosingCTA.tsx        # shared contact card
│  ├─ Footer.tsx
│  └─ icons/GithubIcon.tsx
├─ lib/
│  └─ projects.ts           # verified project data (single source of truth)
├─ public/
│  ├─ assets/               # homepage photographs
│  ├─ logo/                 # official ZKR symbol and favicons
│  └─ projects/             # real WebP screenshots per project
├─ screenshots/             # final desktop, tablet and mobile captures for this README
├─ DESIGN.md                # design direction, tokens and measured contrast
├─ tailwind.config.ts
├─ next.config.ts
├─ eslint.config.mjs
├─ postcss.config.mjs
├─ tsconfig.json
└─ package.json
```

Each folder in `public/projects/` includes a short `README.md` describing its captures. `public/projects/zkr-coffee/` and `public/projects/zkr-festival/` also keep additional `desktop-0*.webp` captures from the earlier case-study layout as source material; the current site uses `cover.webp` for each project.

## Installation and local development

**Prerequisites:** Node.js ≥ 20.9.0 and npm. No environment variables are required.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) for the homepage and [http://localhost:3000/projects](http://localhost:3000/projects) for the projects page.

To preview the production build locally:

```bash
npm run build
npm run start
```

## Build, lint and typecheck commands

| Command | What it runs | Purpose |
| --- | --- | --- |
| `npm run dev` | `next dev` | Start the development server on port 3000 |
| `npm run typecheck` | `tsc --noEmit` | Type-check without emitting files |
| `npm run lint` | `eslint` | Lint the codebase with `eslint-config-next` |
| `npm run build` | `next build` | Create the optimized production build |
| `npm run start` | `next start` | Serve the production build on port 3000 |

## Deployment

The project deploys as a standard Next.js application with no environment variables or external services.

- **Vercel:** import the repository, keep the detected Next.js settings (install `npm install`, build `npm run build`) and deploy. The GitHub repository's homepage points to <https://zkrcompany.vercel.app>.
- **Any Node.js host:** run `npm install && npm run build`, then `npm run start` behind a reverse proxy on a Node.js runtime ≥ 20.9.0. Both routes are statically prerendered at build time.
- **Domain:** `metadataBase` in `app/layout.tsx` is set to `https://zkrcompany.com`; update that value if the production domain changes.
- **File names:** component imports are case-sensitive, matching the PascalCase filenames in `components/`.

## Contact and official links

- **Zakariaa Adli** — Independent Developer
- Email: [zakariaaadli@gmail.com](mailto:zakariaaadli@gmail.com)
- GitHub: <https://github.com/Zakariaa-Adli>
- Live site: <https://zkrcompany.vercel.app>
- Portfolio: <https://zkrportfolio.vercel.app/>
