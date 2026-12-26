import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { EditorialSplit } from "@/components/EditorialSplit";
import { ClosingCTA } from "@/components/ClosingCTA";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <EditorialSplit />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
