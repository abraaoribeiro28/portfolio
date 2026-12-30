"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  FINE_POINTER,
  followPointer,
  MOTION_OK,
  revealOnScroll,
  whileMatching,
} from "@/lib/motion";

/** Below `lg` the parts stack, so most of them start past the fold. */
const STACKED = `${MOTION_OK} and (width < 64rem)`;

const revealParts = revealOnScroll(
  '[data-reveal="result"], [data-reveal="intro"], [data-reveal="step"], [data-reveal="contact"]',
);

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
