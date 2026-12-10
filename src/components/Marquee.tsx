import { For, createSignal, onSettled, type ParentProps } from "solid-js";
import type { JSX } from "@solidjs/web";

interface MarqueeProps extends ParentProps {
  /** Duration of one full scroll cycle in seconds */
  duration?: number;
  /** Pause animation when hovering over the marquee */
  pauseOnHover?: boolean;
  /** Reverse scroll direction */
  reverse?: boolean;
}

export default function Marquee(props: MarqueeProps) {
  const [copyCount, setCopyCount] = createSignal(2);
  let wrapper!: HTMLDivElement;
  let content!: HTMLDivElement;

  const trackStyle = (): JSX.CSSProperties => ({
    "--marquee-duration": `${props.duration ?? 15}s`,
    "--marquee-direction": props.reverse ? "reverse" : "normal",
    "--marquee-shift": `${-100 / copyCount()}%`,
  });

  onSettled(() => {
    const updateCopyCount = () => {
      const contentWidth = content.getBoundingClientRect().width;
      if (contentWidth > 0) {
        setCopyCount(
          Math.max(2, Math.ceil(wrapper.clientWidth / contentWidth) + 1),
        );
      }
    };

    const observer = new ResizeObserver(updateCopyCount);
    observer.observe(wrapper);
    observer.observe(content);
    updateCopyCount();
    return () => observer.disconnect();
  });

  return (
    <div class="marquee-wrapper" ref={wrapper}>
      <div class="marquee-track" style={trackStyle()}>
        <div class="marquee-content" ref={content}>
          {props.children}
        </div>
        <For
          each={Array.from({ length: copyCount() - 1 }, (_, index) => index)}
        >
          {() => (
            <div class="marquee-content" aria-hidden="true">
              {props.children}
            </div>
          )}
        </For>
      </div>
    </div>
  );
}
