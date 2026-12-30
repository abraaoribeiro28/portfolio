"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  FINE_POINTER,
  followPointer,
  MOTION_OK,
  revealOnScroll,
  whileMatching,
} from "@/lib/motion";

const revealParts = revealOnScroll(
  '[data-services="title"], [data-services="part"], [data-services="art"]',
);

type ServicesMotionProps = {
  children: ReactNode;
  className: string;
  id: string;
  labelledBy: string;
};

/** Reveals the parts on scroll and follows the mouse. The children stay server-rendered. */
export function ServicesMotion({
  children,
  className,
  id,
  labelledBy,
}: ServicesMotionProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const stops = [
      whileMatching(MOTION_OK, root, revealParts),
      whileMatching(FINE_POINTER, root, followPointer),
    ];
    return () => stops.forEach((stop) => stop());
  }, []);

  return (
    <section
      ref={rootRef}
      id={id}
      aria-labelledby={labelledBy}
      className={className}
    >
      {children}
    </section>
  );
}
