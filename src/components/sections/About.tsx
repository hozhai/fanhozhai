import { ResponsiveImage } from "@responsive-image/solid";

// @ts-ignore - the responsive-image Vite plugin handles this module type
import selfie_1 from "../../assets/images/selfie_1.png?responsive";
// @ts-ignore - the responsive-image Vite plugin handles this module type
import selfie_2 from "../../assets/images/selfie_2.png?responsive";
// @ts-ignore - the responsive-image Vite plugin handles this module type
import selfie_3 from "../../assets/images/selfie_3.png?responsive";

export default function AboutSection() {
  return (
    <section class="page-section page-grid relative p-16 registration-marks-bottom">
      <h1 class="text-center pt-2 col-span-full">~ Who am I? ~</h1>
      <div class="col-span-full grid grid-cols-subgrid">
        <figure class="col-span-full lg:col-span-4 self-center h-full">
          <div class="grid grid-cols-2 items-center gap-2">
            <ResponsiveImage
              src={selfie_1}
              height={600}
              class="col-start-1 col-span-4 row-start-1
             w-full -rotate-6 mb-32 px-2 pt-2 bg-white pb-5 border-border border"
            />
            <ResponsiveImage
              src={selfie_2}
              height={600}
              class="col-start-3 col-span-4 row-start-1 mt-16
             w-full rotate-6 z-10 px-2 pt-2 bg-white pb-5 border-border border"
            />
            <ResponsiveImage
              src={selfie_3}
              height={600}
              class="col-start-1 col-span-4 row-start-1
             w-full -rotate-12 z-10 -mt-32 px-2 pt-2 bg-white pb-5 border-border border"
            />
          </div>
          <figcaption class="italic text-sm text-muted-foreground mt-4">
            <span class="font-mono">FIG 01</span> - Concert Band Performance
            2025
            <br />
            <span class="font-mono">FIG 02</span> - SAAC STEM 2025
            <br />
            <span class="font-mono">FIG 03</span> - On the plane to SAAC STEM
          </figcaption>
        </figure>

        <div class="max-w-[70ch] leading-relaxed col-start-5 col-span-12">
          <p class="indent-4">
            <span class="font-display text-2xl">H</span>i! My name is
            Fanhongmeng Zhai, but I like to have everyone call me Zhai because
            it's easier (and more efficient, though I do sometimes get confused
            of whether someone's getting my attention or not). I'm originally
            from China but I've been living in Chile for most of my life. Chile
            is where I've had most of my education, and is where I'll graduate.
            I will graduate from The International School Nido de Águilas
            towards the end of Q2, 2027.
          </p>
          <p class="indent-4 mt-4">
            I don't find myself doing sports very often, and instead I prefer to
            indulge in more indoor activites, such as playing videogames,
            playing the guitar, singing, writing, and programming. I first
            started programming when I was 9 trying to figure out how Roblox
            Studio worked. It all spiraled from there: learning web development,
            then digging into Discord bots, and finally ending with a little bit
            of full-stack and a tiny bit of systems. I mainly code in
            TypeScript, but I've also been learning Rust.
          </p>
          <p class="indent-4 mt-4">
            Other than coding, something else I could see myself doing in 10
            years is teaching. As of now, I lead my school's coding club, where
            I teach TypeScript to people of all skill levels, but mostly
            beginners. I honestly don't know where this passion for teaching and
            spreading knowledge comes from. I think I just like yapping about my
            interests. I hope to either become a university professor, or
            alternatively, a high school teacher for IB/AP Computer Science
            (something that I wish my school offered).
          </p>
        </div>
      </div>
      <p class="absolute top-1 left-1 opacity-50 font-mono uppercase">
        2 / ABOUT
      </p>
    </section>
  );
}
