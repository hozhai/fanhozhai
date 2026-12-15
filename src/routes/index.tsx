import { Title } from "@solidjs/meta";

import HeroSection from "../components/sections/Hero";
import AboutSection from "../components/sections/About";
import RfgSection from "../components/sections/Rfg";

export default function Home() {
  return (
    <main class="mx-auto w-full max-w-full lg:w-[clamp(56rem,65vw,72rem)] bg-canvas">
      <Title>home - fanhozhai</Title>
      <HeroSection />
      <AboutSection />
      <RfgSection />
    </main>
  );
}
