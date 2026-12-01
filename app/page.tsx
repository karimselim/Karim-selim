import { GlobalCanvas } from "@/features/home/components/GlobalCanvas/GlobalCanvas";
import Hero from "@/features/home/components/Hero/Hero";
import About from "@/features/home/components/About/About";
import Gallery from "@/features/home/components/Gallery/Gallery";
import Skills from "@/features/home/components/Skills/Skills";

export default function HomePage() {
  return (
    <>
      <GlobalCanvas />
      <div className="relative z-10 w-full">
        <Hero />
        <About />
        <Gallery />
        <Skills />
      </div>
    </>
  );
}
