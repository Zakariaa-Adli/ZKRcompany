/** Five real, public projects under Zakariaa-Adli. No invented clients or metrics. */

export type Project = {
  slug: string;
  title: string;
  category: string;
  /** Honest label for demos/concepts so they are never mistaken for client work. */
  disclosure?: string;
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  cover: string;
  gallery?: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "zkr-estate",
    title: "ZKR Estate",
    category: "Real-estate platform",
    summary:
      "A property platform with structured listings, authentication and a database-backed workflow for browsing and managing real-estate inventory.",
    problem: "Property listings scattered across documents and messages are hard to browse, maintain and keep accurate.",
    solution:
      "A Next.js application with Prisma and PostgreSQL models, Auth.js access control and a clear listing experience.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js", "Tailwind CSS"],
    liveUrl: "https://zkr-estate.vercel.app/",
    githubUrl: "https://github.com/Zakariaa-Adli/ZKR-Estate",
    cover: "/projects/zkr-estate/cover.webp",
    featured: true,
  },
  {
    slug: "zkr-store",
    title: "ZKR Store",
    category: "E-commerce platform · Demo",
    disclosure: "Demo checkout — no payments are collected",
    summary:
      "A full storefront with product catalogues, cart state and a demo checkout flow backed by a relational database and authentication.",
    problem: "A storefront needs more than product cards: catalogues, accounts and cart state have to stay consistent.",
    solution:
      "A Next.js storefront with Prisma, PostgreSQL and NextAuth, with the unpaid demo checkout clearly stated.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "NextAuth", "Tailwind CSS"],
    liveUrl: "https://zkr-ecommerce.vercel.app/",
    githubUrl: "https://github.com/Zakariaa-Adli/ZKR-Ecommerce",
    cover: "/projects/zkr-store/cover.webp",
    featured: true,
  },
  {
    slug: "zkr-resume",
    title: "ZKR Resume",
    category: "Resume builder · Demo",
    disclosure: "Browser-only demo — no backend or account storage",
    summary:
      "An interactive resume builder with live editing and client-side state, designed for fast iteration and instant preview.",
    problem: "Editing a resume in a word processor makes structure and layout changes slow and error-prone.",
    solution:
      "A browser-only Next.js builder using Zustand for state and Radix UI primitives for accessible controls.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Radix UI"],
    liveUrl: "https://zkr-resumeai.vercel.app/",
    githubUrl: "https://github.com/Zakariaa-Adli/ZKRresumeai",
    cover: "/projects/zkr-resume/cover.webp",
    featured: true,
  },
  {
    slug: "zkr-coffee",
    title: "ZKR Coffee",
    category: "Coffee brand · Website",
    summary:
      "A warm, atmospheric website for a Casablanca coffee brand: menu, brand story, farm-to-cup narrative and an order action.",
    problem: "A coffee brand needs a site that carries its atmosphere while making the menu and ordering action obvious.",
    solution:
      "A React and TypeScript site with a curated menu, brand sections, full-bleed photography and a clear order button.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://zkrcoffee.vercel.app/",
    githubUrl: "https://github.com/Zakariaa-Adli/ZKRCoffee",
    cover: "/projects/zkr-coffee/cover.webp",
    gallery: [
      "/projects/zkr-coffee/desktop-01.webp",
      "/projects/zkr-coffee/desktop-02.webp",
      "/projects/zkr-coffee/desktop-03.webp",
      "/projects/zkr-coffee/desktop-04.webp",
    ],
  },
  {
    slug: "zkr-festival",
    title: "ZKR Festival",
    category: "Festival concept · Website",
    disclosure: "Fictional festival — portfolio concept piece",
    summary:
      "A high-energy event concept website with lineup, experience gallery, schedule and tickets in one visual system.",
    problem: "An event site has to hold a lot of information while keeping the atmosphere and ticket action front and centre.",
    solution:
      "A React and TypeScript experience with an artist grid, stage photo carousel, masonry gallery and clear ticket CTA.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://zkrfestival.vercel.app/",
    githubUrl: "https://github.com/Zakariaa-Adli/ZKRFestival",
    cover: "/projects/zkr-festival/cover.webp",
    gallery: [
      "/projects/zkr-festival/desktop-01.webp",
      "/projects/zkr-festival/desktop-02.webp",
      "/projects/zkr-festival/desktop-03.webp",
    ],
  },
];
