import Marquee from "../Marquee";

export default function HeroSection() {
  return (
    <section class="page-grid page-section items-center registration-marks-bottom">
      <Marquee class="col-span-full">
        <p>/</p>
      </Marquee>

      <div class="relative isolate col-span-full grid grid-cols-subgrid items-center my-16">
        <div
          class="col-span-full
                    md:col-span-3 md:col-start-1
                    lg:col-span-3 lg:col-start-3
                    justify-self-center"
        >
          <h1>
            <span class="block font-sans">hello, i'm</span>
            <span
              class="block font-display text-accent text-8xl
                     lg:text-9xl -mt-6 underline underline-offset-8"
            >
              zhai
            </span>
          </h1>
        </div>

        <div
          class="col-span-full min-w-0 w-full max-w-96 mx-auto
                    text-center md:text-left
                    md:col-span-5 md:col-start-4
                    lg:col-span-5 lg:col-start-6 md:block flex justify-center"
        >
          <p class="font-sans text-xl md:text-2xl xl:text-3xl">
            a future teacher-developer who wants to make a{" "}
            <span class="font-display text-5xl text-accent">change </span>
            in the world.
          </p>
        </div>

        <p
          aria-hidden="true"
          class="font-hanzi opacity-10 absolute -z-10
                 top-1/2 left-1/2
                 -translate-x-1/2 -translate-y-1/2
                 text-nowrap pointer-events-none select-none text-[clamp(5rem,15vw,12rem)]"
        >
          翟洪蒙
        </p>
      </div>

      <Marquee class="col-span-full" reverse>
        <p>\</p>
      </Marquee>

      <p class="absolute top-1 left-1 opacity-50 font-mono uppercase">
        1 / Hero
      </p>
    </section>
  );
}
