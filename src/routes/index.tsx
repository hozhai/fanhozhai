import { Title } from "@solidjs/meta";

import HeroSection from "../components/sections/Hero";
import AboutSection from "../components/sections/About";
import RfgSection from "../components/sections/Rfg";
import SocialSection from "../components/sections/Social";
import FooterSection from "../components/sections/Footer";

export default function Home() {
  return (
    <main class="mx-auto w-full max-w-full lg:w-[clamp(56rem,65vw,72rem)] bg-canvas isolate">
      <Title>home - fanhozhai</Title>
      <HeroSection />
      <AboutSection />
      <RfgSection />
      <SocialSection />
      <FooterSection n={5} />
    </main>
  );
}
