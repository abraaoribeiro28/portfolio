export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export type Effect = (root: HTMLElement) => () => void;

/** Runs `effect` while `query` matches. Returns a function that stops it. */
export function whileMatching(query: string, root: HTMLElement, effect: Effect) {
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

/**
 * Marks the matching parts below the fold as `waiting`, then as `shown` the
 * first time each one is scrolled into view. The styles live in the section CSS.
 */
export function revealOnScroll(selector: string): Effect {
  return (root) => {
    const parts = root.querySelectorAll<HTMLElement>(selector);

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
}
