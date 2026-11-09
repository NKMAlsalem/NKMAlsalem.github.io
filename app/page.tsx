import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { CaseStudy } from "@/components/CaseStudy";
import { Approach, Contact, Footer, Lab, Skills } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="wrap">
        <Hero />
        <CaseStudy />
        <Approach />
        <Skills />
        <Lab />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
