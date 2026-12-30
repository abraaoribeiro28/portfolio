"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { MOTION_OK, revealOnScroll, whileMatching } from "@/lib/motion";
import { driveCarousel, followFocus, trackHover } from "./carousel-effects";

const MOUSE = "(hover: hover) and (pointer: fine)";

const revealParts = revealOnScroll("[data-enter]");

type ProjectsMotionProps = {
  children: ReactNode;
  className: string;
  id: string;
  labelledBy: string;
};

/** Adds what CSS alone cannot do. The children stay server-rendered. */
export function ProjectsMotion({
  children,
  className,
  id,
  labelledBy,
}: ProjectsMotionProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const stops = [
      whileMatching(MOTION_OK, root, revealParts),
      whileMatching(MOUSE, root, trackHover),
      followFocus(root),
    ];
    if (!CSS.supports("animation-timeline: view()")) {
      stops.push(driveCarousel(root));
    }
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
