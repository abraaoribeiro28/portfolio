import type { CSSProperties } from "react";
import { siteConfig } from "@/config/site";

/**
 * The name across the whole panel, fading into it. Decorative: the copyright
 * line already says it. The size in `cqw` is what makes this name fill the
 * width, so it must be adjusted if the name changes. Each letter carries its own
 * gradient: a mask over the word would be redrawn on every frame they move.
 */
export function FooterWordmark() {
  return (
    <p
      aria-hidden="true"
      data-footer="wordmark"
      className="mt-8 flex overflow-y-clip text-[30cqw] leading-none font-semibold select-none lg:mt-10"
    >
      {[...siteConfig.name].map((letter, index) => (
        <span
          key={index}
          data-footer="letter"
          // Later letters move further, so the word opens and closes.
          data-depth={4 + index * 4}
          className="bg-linear-to-b from-white from-20% to-transparent to-85% bg-clip-text text-transparent not-first:-ml-[0.035em]"
          style={{ "--index": index } as CSSProperties}
        >
          {letter}
        </span>
      ))}
    </p>
  );
}
