"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  FINE_POINTER,
  followPointer,
  MOTION_OK,
  revealOnScroll,
  whileMatching,
  type Effect,
} from "@/lib/motion";

/**
 * The last row is left out on purpose: at the end of the page it may never rise
 * above the line where parts are revealed.
 */
const revealParts = revealOnScroll(
  '[data-footer="title"], [data-footer="part"], [data-footer="wordmark"]',
);

/** Keeps the glow under the pointer. It rests in the middle of the panel. */
const followLight: Effect = (root) => {
  const light = root.querySelector<HTMLElement>('[data-footer="light"]');
  if (!light) return () => {};

  const onMove = (event: PointerEvent) => {
    const { left, top, width, height } = root.getBoundingClientRect();
    const x = event.clientX - left - width / 2;
    const y = event.clientY - top - height / 2;
    light.style.translate = `${x.toFixed(0)}px ${y.toFixed(0)}px`;
    light.style.opacity = "1";
  };
  const onLeave = () => {
    light.style.opacity = "";
  };

  root.addEventListener("pointermove", onMove, { passive: true });
  root.addEventListener("pointerleave", onLeave);

  return () => {
    root.removeEventListener("pointermove", onMove);
    root.removeEventListener("pointerleave", onLeave);
    light.style.translate = "";
    light.style.opacity = "";
  };
};

type FooterMotionProps = {
  children: ReactNode;
  className: string;
  id: string;
  labelledBy: string;
};

/** Reveals the parts on scroll and follows the mouse. The children stay server-rendered. */
export function FooterMotion({
  children,
  className,
  id,
  labelledBy,
}: FooterMotionProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const stops = [
      whileMatching(MOTION_OK, root, revealParts),
      // First, because it reads a position: after the other one has moved the
      // layers, that would force the browser to recalculate styles.
      whileMatching(FINE_POINTER, root, followLight),
      whileMatching(FINE_POINTER, root, followPointer),
    ];
    return () => stops.forEach((stop) => stop());
  }, []);

  return (
    <footer
      ref={rootRef}
      id={id}
      aria-labelledby={labelledBy}
      className={className}
    >
      {children}
    </footer>
  );
}
