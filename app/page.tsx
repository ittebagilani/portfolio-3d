import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import FeaturedStack from "@/components/sections/FeaturedStack";
import WorkList from "@/components/sections/WorkList";
import Photography from "@/components/sections/Photography";
import Career from "@/components/sections/Career";
import Marquee from "@/components/sections/Marquee";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <FeaturedStack />
      <WorkList />
      <Photography />
      <Career />
      <Marquee />
      <Contact />
    </>
  );
}
