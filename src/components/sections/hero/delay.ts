import type { CSSProperties } from "react";

type Delays = {
  /** Milliseconds after the first paint, for the entrance. */
  entrance: number;
  /** Milliseconds after being scrolled into view, on small screens. */
  shown?: number;
};

/** Staggers a `data-reveal` element; `hero.css` reads the variables. */
export function delay({ entrance, shown = 0 }: Delays) {
  return {
    "--delay": `${entrance}ms`,
    "--shown-delay": `${shown}ms`,
  } as CSSProperties;
}
