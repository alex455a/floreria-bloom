import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Gallery from "@/components/Gallery";
import Finale from "@/components/Finale";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <main>
      <SmoothScroll />
      <Hero />
      <Story />
      <Gallery />
      <Finale />
    </main>
  );
}
