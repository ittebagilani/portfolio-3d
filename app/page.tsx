import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import FeaturedStack from "@/components/sections/FeaturedStack";
import Outro from "@/components/sections/Outro";
import Contact from "@/components/sections/Contact";
import ScrollPath from "@/components/ui/ScrollPath";

export default function Home() {
  return (
    <>
      <Hero />
      {/* One scroll-drawn line after the hero. It waits above the projects and carries on below them. */}
      <div className="relative isolate">
        <ScrollPath />
        <Intro />
        <FeaturedStack />
        <Outro />
      </div>
      <Contact />
    </>
  );
}
