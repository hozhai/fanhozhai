import { Title } from "@solidjs/meta";
import Marquee from "../components/Marquee";

export default function Home() {
  return (
    <main class="px-4 lg:w-[65vw]">
      <Title>home - fanhozhai</Title>
      <section class="page-grid page-section border-x items-center">
        <Marquee class="col-span-full">
          <p>/</p>
        </Marquee>

        <div class="relative isolate col-span-full grid grid-cols-subgrid items-center my-16">
          <div
            class="col-span-full justify-self-center
                md:col-span-3 md:col-start-1
                lg:col-span-3 lg:col-start-3"
          >
            <h1 class="font-sans">hello, i'm</h1>
            <h1
              class="font-display text-accent text-8xl
                 lg:text-9xl -mt-6 underline"
            >
              zhai
            </h1>
          </div>

          <div
            class="col-span-full min-w-0 w-full max-w-96
                text-center md:text-left
                md:col-span-5 md:col-start-4
                lg:col-span-5 lg:col-start-6"
          >
            <h1 class="font-sans">
              a future teacher-developer who wants to make a{" "}
              <span class="font-display text-4xl text-accent">change </span>
              in the world.
            </h1>
          </div>

          <p
            aria-hidden="true"
            class="font-hanzi opacity-10 absolute -z-10
             text-[12rem] top-1/2 left-1/2
             -translate-x-1/2 -translate-y-1/2
             text-nowrap pointer-events-none select-none"
          >
            翟洪蒙
          </p>
        </div>

        <Marquee class="col-span-full" reverse>
          <p>\</p>
        </Marquee>

        <p class="absolute top-1 left-1 opacity-30 font-mono uppercase">
          1 / Hero
        </p>
      </section>

      <section class="border-x border-b border-border relative p-16">
        <h2 class="text-center pt-2">Who am I?</h2>
        <div class="flex justify-center">
          <p class="mt-4 max-w-[70ch] leading-relaxed">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aliquam
            ipsum facere ea quis. Minus facilis omnis commodi explicabo labore
            cumque pariatur autem, fugit hic et, adipisci atque beatae quibusdam
            dignissimos! Pariatur dolores corporis aliquam consectetur, non
            cupiditate eligendi harum amet consequuntur maiores repellat? Ab
            neque impedit debitis veniam dolore? Numquam nesciunt corrupti totam
            eos esse mollitia, laboriosam quia eum officiis! Harum,
            exercitationem corporis. Dolore sint, eligendi ut iste sed aliquam
            similique nam accusamus vero adipisci consequatur mollitia magnam et
            dolor minus, veniam labore velit, eius iusto. Quia dolor nostrum
            ullam. Incidunt, quos. Consectetur pariatur minus deleniti quibusdam
            quidem iste a neque fugit libero sapiente veniam ex, quam quos ipsam
            ea voluptatem sunt quis debitis tenetur, perspiciatis veritatis
            commodi odio laudantium. Nemo dolorum voluptas maiores! Accusamus
            neque recusandae nobis, distinctio culpa tempora tenetur placeat
            sunt accusantium adipisci, dicta labore explicabo quasi, ipsum
            laboriosam quam autem porro nisi. Quibusdam reiciendis neque
            incidunt!
          </p>
        </div>
        <p class="absolute top-1 left-1 opacity-30 font-mono uppercase">
          2 / ABOUT
        </p>
      </section>
    </main>
  );
}
