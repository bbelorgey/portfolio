import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Missions from "@/components/Missions";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <Hero />
        <Missions />
        <Projects />
        <Experience />
        <Stack />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
