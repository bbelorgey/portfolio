import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Missions from "@/components/Missions";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <Hero />
        <Manifesto />
        <Missions />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
