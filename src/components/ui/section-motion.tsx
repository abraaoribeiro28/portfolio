"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  FINE_POINTER,
  followPointer,
  MOTION_OK,
  revealOnScroll,
  whileMatching,
} from "@/lib/motion";

type SectionMotionProps = {
  children: ReactNode;
  className: string;
  id: string;
  labelledBy: string;
  /** Selector of the parts revealed on scroll. Their styles live in the section CSS. */
  reveal: string;
};

/** Reveals the parts on scroll and follows the mouse. The children stay server-rendered. */
export function SectionMotion({
  children,
  className,
  id,
  labelledBy,
  reveal,
}: SectionMotionProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const stops = [
      whileMatching(MOTION_OK, root, revealOnScroll(reveal)),
      whileMatching(FINE_POINTER, root, followPointer),
    ];
    return () => stops.forEach((stop) => stop());
  }, [reveal]);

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
