import Hero from "@/components/Hero";
import About from "@/components/About";
import World from "@/components/World";
import Powers from "@/components/Powers";
import Timeline from "@/components/Timeline";
import Characters from "@/components/Characters";
import Gallery from "@/components/Gallery";
import ArchivePreview from "@/components/ArchivePreview";
import Quotes from "@/components/Quotes";
import Community from "@/components/Community";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <World />
      <Powers />
      <Timeline />
      <Characters />
      <Gallery preview />
      <ArchivePreview />
      <Quotes />
      <Community />
    </>
  );
}
