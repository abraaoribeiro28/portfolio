import type { CSSProperties } from "react";

/** Turn of a `data-art` element in the entrance; `services.css` reads it. */
export function order(position: number) {
  return { "--order": position } as CSSProperties;
}
