import { Badge } from "@/components/ui/badge";
import { SocialLinks } from "@/components/ui/social-links";
import { siteConfig } from "@/config/site";
import { delay } from "./delay";

const titleLines = ["Ideias ", "que viram ", "software"] as const;

export function HeroHeadline() {
  return (
    <div
      data-scroll="headline"
      className="relative z-20 px-5 pt-28 sm:px-8 lg:absolute lg:top-[17%] lg:left-0 lg:px-12 lg:pt-0"
    >
      <div data-reveal="lead" style={delay({ entrance: 150 })}>
        <Badge tone="onAccent">{siteConfig.role}</Badge>
      </div>

      <h1
        id="hero-title"
        className="mt-5 text-[clamp(3.25rem,15vw,5.5rem)] leading-[0.98] font-medium tracking-[-0.04em] text-white lg:text-[min(6vw,11.5svh)]"
      >
        {titleLines.map((line, index) => (
          // Masks the line while it slides up; the padding keeps descenders visible.
          <span key={line} className="-mb-[0.16em] block overflow-clip pb-[0.16em]">
            <span
              data-reveal="line"
              style={delay({ entrance: index * 90 })}
              className="block"
            >
              {line}
            </span>
          </span>
        ))}
      </h1>

      <div
        data-reveal="lead"
        style={delay({ entrance: 250 })}
        className="mt-8 flex flex-wrap items-center gap-4 lg:mt-[4svh]"
      >
        <a
          href="#projetos"
          className="inline-flex min-h-14 items-center rounded-full bg-surface px-8 font-medium text-ink shadow-glow transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
        >
          Ver projetos
        </a>
        <SocialLinks />
      </div>
    </div>
  );
}
