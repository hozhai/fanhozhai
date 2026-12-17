import { createSignal, onCleanup, onSettled } from "solid-js";
import factsText from "../../data/facts.txt?raw";

const facts = factsText
  .split("\n")
  .map((fact) => fact.trim())
  .filter(Boolean);

type RfgPhase = "idle" | "sucking" | "shaking" | "emitting";

export default function RfgSection() {
  const [current, setCurrent] = createSignal(
    facts[Math.floor(Math.random() * facts.length)],
  );
  const [phase, setPhase] = createSignal<RfgPhase>("idle");
  const timers: ReturnType<typeof setTimeout>[] = [];

  function generateFact() {
    const alternatives = facts.filter((fact) => fact !== current());
    const pool = alternatives.length > 0 ? alternatives : facts;
    setCurrent(() => pool[Math.floor(Math.random() * pool.length)].replace("{factsNum}", facts.length.toString()));
  }

  function schedule(callback: () => void, delay: number) {
    const timer = setTimeout(callback, delay);
    timers.push(timer);
  }

  onSettled(generateFact);
  onCleanup(() => timers.forEach(clearTimeout));

  return (
    <section class="page-section page-grid relative p-16 registration-marks-bottom">
      <h1 class="col-span-full col-start-1 pt-2 text-center">
        ~ Random Fact Generator ~
      </h1>
      <div class="col-span-full grid place-items-center">
        <p
          aria-live="polite"
          class={[
            "px-3 py-2 bg-card w-max col-span-full font-mono text-center",
            {
              "rfg-fact-sucking": phase() === "sucking",
              "rfg-fact-hidden": phase() === "shaking",
              "rfg-fact-emitting": phase() === "emitting",
            },
          ]}
        >
          "{current()}"
        </p>
      </div>
      <button
        type="button"
        aria-label="Generate a new random fact"
        aria-busy={phase() !== "idle" ? "true" : "false"}
        disabled={phase() !== "idle"}
        class={[
          "col-span-full justify-self-center px-4 py-2 border border-border bg-accent text-accent-foreground font-mono cursor-pointer hover:brightness-90",
          { "rfg-button-shake": phase() === "shaking" },
        ]}
        onClick={() => {
          if (phase() !== "idle") return;

          setPhase("sucking");
          schedule(() => setPhase("shaking"), 500);
          schedule(() => {
            generateFact();
            setPhase("emitting");
          }, 850);
          schedule(() => setPhase("idle"), 1350);
        }}
      >
        Shuffle
      </button>
      <p class="absolute top-1 left-1 opacity-50 font-mono uppercase">
        3 / RFG
      </p>
    </section>
  );
}
