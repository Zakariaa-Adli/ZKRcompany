/**
 * Projects shown on /projects — the single source of truth.
 *
 * Every entry was verified on 2026-12-26 against its own GitHub repository
 * (owner: Zakariaa-Adli, public, not a fork), its README and its live
 * deployment (all five returned HTTP 200 with a matching page title). Covers
 * are real screenshots of each live site, never mockups.
 *
 * Honesty rules:
 * - ZKR Store and ZKR Resume are portfolio demos. Store checkout is an unpaid
 *   demo order (no real payments or email delivery); Resume runs entirely in
 *   the browser with no backend or accounts.
 * - ZKR Festival is a concept site for a fictional festival, built as a
 *   front-end portfolio piece (see its repository README).
 * - Do not add clients, metrics, outcomes or screenshots that do not exist.
 */
export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  /** Real screenshot of the live site, served from /public/projects/<slug>/cover.webp */
  cover: string;
  coverAlt: string;
  liveUrl: string;
  sourceUrl: string;
};

export const projects: Project[] = [
  {
    slug: "zkr-estate",
    title: "ZKR Estate",
    category: "Real-estate platform",
    description:
      "A full-stack real-estate platform for Morocco. Browse apartments, villas and commercial spaces, contact agents directly, and manage listings from user, agent and admin workspaces — in English, French, Arabic and Spanish.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js", "Tailwind CSS"],
    cover: "/projects/zkr-estate/cover.webp",
    coverAlt:
      "ZKR Estate homepage: the headline “Find a place you’ll love to call home” above a two-tier property search panel, with a house photograph behind it.",
    liveUrl: "https://zkr-estate.vercel.app",
    sourceUrl: "https://github.com/Zakariaa-Adli/ZKR-Estate",
  },
  {
    slug: "zkr-store",
    title: "ZKR Store",
    category: "E-commerce demo",
    description:
      "A full-stack e-commerce portfolio demo: storefront, cart, customer accounts, order tracking and an admin panel for orders, products, inventory and customers. Checkout is a clearly labelled unpaid demo order — no real payments are taken.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "NextAuth", "Tailwind CSS"],
    cover: "/projects/zkr-store/cover.webp",
    coverAlt:
      "ZKR Store homepage: a dark storefront with the headline “Thoughtful goods for modern living” beside a featured smartwatch product card.",
    liveUrl: "https://zkr-ecommerce.vercel.app",
    sourceUrl: "https://github.com/Zakariaa-Adli/ZKR-Ecommerce",
  },
  {
    slug: "zkr-resume",
    title: "ZKR Resume",
    category: "Resume builder demo",
    description:
      "A browser-based resume builder demo with six templates, a live editor and offline writing tools. Finished resumes export as PDF, DOCX or JSON — everything runs in the browser, with no account or backend.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Radix UI"],
    cover: "/projects/zkr-resume/cover.webp",
    coverAlt:
      "ZKR Resume homepage: “Resumes built like production software” in large serif type above links to the live demo and template gallery.",
    liveUrl: "https://zkr-resumeai.vercel.app",
    sourceUrl: "https://github.com/Zakariaa-Adli/ZKRresumeai",
  },
  {
    slug: "zkr-coffee",
    title: "ZKR Coffee",
    category: "Coffee brand · Website",
    description:
      "A dark, warm-toned landing page for ZKR Coffee, a coffee brand in Casablanca: the menu, the brand story and an order button in one place.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS"],
    cover: "/projects/zkr-coffee/cover.webp",
    coverAlt:
      "ZKR Coffee homepage: espresso pouring into cups behind the ZKR Coffee DEKKA wordmark and a weekly special card.",
    liveUrl: "https://zkrcoffee.vercel.app",
    sourceUrl: "https://github.com/Zakariaa-Adli/ZKRCoffee",
  },
  {
    slug: "zkr-festival",
    title: "ZKR Festival",
    category: "Festival concept · Website",
    description:
      "A concept website for a fictional music festival: lineup, experience, schedule, tickets and gallery in one place. Built as a front-end portfolio piece.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS"],
    cover: "/projects/zkr-festival/cover.webp",
    coverAlt:
      "ZKR Festival homepage: the ZKR Festival wordmark over a concert crowd under purple stage lights.",
    liveUrl: "https://zkrfestival.vercel.app",
    sourceUrl: "https://github.com/Zakariaa-Adli/ZKRFestival",
  },
];

export const [featuredProject, ...moreProjects] = projects;
