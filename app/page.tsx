import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { WhatWeBuild } from "@/components/sections/WhatWeBuild";
import { Capabilities } from "@/components/sections/Capabilities";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Process } from "@/components/sections/Process";
import { WhyZKR } from "@/components/sections/WhyZKR";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  founder: { "@type": "Person", name: site.founder },
  address: { "@type": "PostalAddress", addressLocality: "Casablanca", addressCountry: "MA" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <About />
        <WhatWeBuild />
        <Capabilities />
        <FeaturedWork />
        <Process />
        <WhyZKR />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
