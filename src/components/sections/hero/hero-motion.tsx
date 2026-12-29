"use client";

import { useEffect, useRef, type ReactNode } from "react";

const MOTION_OK = "(prefers-reduced-motion: no-preference)";
/** Below `lg` the parts stack, so most of them start past the fold. */
const STACKED = `${MOTION_OK} and (width < 64rem)`;
const FINE_POINTER = `${MOTION_OK} and (width >= 64rem) and (hover: hover) and (pointer: fine)`;

type Effect = (root: HTMLElement) => () => void;

/** Runs `effect` while `query` matches. Returns a function that stops it. */
function whileMatching(query: string, root: HTMLElement, effect: Effect) {
  const media = window.matchMedia(query);
  let stop: (() => void) | undefined;

  const sync = () => {
    stop?.();
    stop = media.matches ? effect(root) : undefined;
  };

  sync();
  media.addEventListener("change", sync);

  return () => {
    media.removeEventListener("change", sync);
    stop?.();
  };
}

/** Marks parts below the fold, then reveals each one the first time it shows. */
const revealOnScroll: Effect = (root) => {
  const parts = root.querySelectorAll<HTMLElement>(
    '[data-reveal="result"], [data-reveal="intro"], [data-reveal="step"], [data-reveal="contact"]',
  );

  // The observer reports positions by itself, so nothing here forces a layout.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        const part = target as HTMLElement;

        if (part.dataset.state === "waiting") {
          if (!isIntersecting) continue;
          part.dataset.state = "shown";
        } else if (boundingClientRect.top >= window.innerHeight) {
          part.dataset.state = "waiting";
          continue;
        }

        // Shown now, or already on screen from the start.
        observer.unobserve(part);
      }
    },
    { rootMargin: "0px 0px -12% 0px" },
  );

  for (const part of parts) observer.observe(part);

  return () => {
    observer.disconnect();
    for (const part of parts) delete part.dataset.state;
  };
};

/** Shifts each `data-depth` layer by up to that many pixels with the pointer. */
const followPointer: Effect = (root) => {
  const layers = [...root.querySelectorAll<HTMLElement>("[data-depth]")];

  const shift = (ratio: number) => {
    for (const layer of layers) {
      layer.style.translate = `${(Number(layer.dataset.depth) * ratio).toFixed(1)}px`;
    }
  };
  const onMove = (event: PointerEvent) =>
    shift((event.clientX / window.innerWidth) * 2 - 1);
  const onLeave = () => shift(0);

  root.addEventListener("pointermove", onMove, { passive: true });
  root.addEventListener("pointerleave", onLeave);

  return () => {
    root.removeEventListener("pointermove", onMove);
    root.removeEventListener("pointerleave", onLeave);
    for (const layer of layers) layer.style.translate = "";
  };
};

type HeroMotionProps = {
  children: ReactNode;
  className: string;
  labelledBy: string;
};

/**
 * Adds what CSS alone cannot do: reveals on scroll and pointer depth. The motion
 * itself lives in `hero.css`, and the children stay server-rendered.
 */
export function HeroMotion({ children, className, labelledBy }: HeroMotionProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const stops = [
      whileMatching(STACKED, root, revealOnScroll),
      whileMatching(FINE_POINTER, root, followPointer),
    ];
    return () => stops.forEach((stop) => stop());
  }, []);

  return (
    <section ref={rootRef} aria-labelledby={labelledBy} className={className}>
      {children}
    </section>
  );
}
