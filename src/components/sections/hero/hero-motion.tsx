"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { MOTION_OK, revealOnScroll, whileMatching, type Effect } from "@/lib/motion";

/** Below `lg` the parts stack, so most of them start past the fold. */
const STACKED = `${MOTION_OK} and (width < 64rem)`;
const FINE_POINTER = `${MOTION_OK} and (width >= 64rem) and (hover: hover) and (pointer: fine)`;

const revealParts = revealOnScroll(
  '[data-reveal="result"], [data-reveal="intro"], [data-reveal="step"], [data-reveal="contact"]',
);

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
      whileMatching(STACKED, root, revealParts),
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
