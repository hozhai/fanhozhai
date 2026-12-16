import { For } from "solid-js";

interface FooterSectionProps {
  n: number;
}

const metadata = [
  ["Author", "Fanhongmeng Zhai"],
  ["Typesetting", "Instrument Serif"],
  ["", "Atkinson Hyperlegible Next"],
  ["Framework", "SolidJS"],
  ["Styling", "Tailwind CSS"],
];

export default function FooterSection(props: FooterSectionProps) {
  return (
    <footer class="page-grid page-section border-x registration-marks-bottom">
      <p class="absolute top-1 left-1 opacity-30 font-mono uppercase">
        {props.n} / Colophon
      </p>

      <div class="col-span-full lg:col-span-5">
        <p class="font-mono text-xs uppercase text-muted-foreground">
          Personal portfolio
        </p>

        <p class="font-display text-6xl text-accent">zhai.</p>

        <p class="mt-2 text-muted-foreground">
          Designed, written and developed with care.
        </p>
      </div>

      <dl class="col-span-full lg:col-span-7 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        <For each={metadata}>
          {([key, value]) => (
            <>
              <dt class="font-mono uppercase text-muted-foreground">{key}</dt>
              <dd class="text-right">{value}</dd>
            </>
          )}
        </For>
      </dl>

      <div class="col-span-full border-t border-border pt-4 mt-4 grid grid-cols-3 items-center font-mono text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} / Fanhongmeng Zhai</span>

        <span class="text-center">— EOF —</span>

        <div class="flex justify-end">
          <a
            href="https://github.com/hozhai/fanhozhai"
            target="_blank"
            class="text-right hover:text-accent w-fit"
          >
            SOURCE ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
