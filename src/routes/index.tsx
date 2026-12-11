import { Title } from "@solidjs/meta";

import HeroSection from "../components/sections/Hero";
import AboutSection from "../components/sections/About";

export default function Home() {
  return (
    <main class="mx-auto w-full max-w-full lg:w-[clamp(56rem,65vw,72rem)] bg-canvas">
      <Title>home - fanhozhai</Title>
      <HeroSection />
      <AboutSection />

      <section class="page-section page-grid relative p-16">
        <h1 class="col-span-full pt-2 text-center">
          ~ Random Fact Generator ~
        </h1>
        <p class="absolute top-1 left-1 opacity-30 font-mono uppercase">
          3 / RFG
        </p>
      </section>
    </main>
  );
}
