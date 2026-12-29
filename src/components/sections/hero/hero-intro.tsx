import { Badge } from "@/components/ui/badge";
import { MapPinIcon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";
import { ContactCard } from "./contact-card";
import { delay } from "./delay";
import { HeroPanel } from "./hero-panel";

const steps = [
  { title: "Entender", detail: "o problema real" },
  { title: "Construir", detail: "em etapas curtas" },
  { title: "Acompanhar", detail: "depois da entrega" },
] as const;

/** Type sizes use `cqw`, so the greeting always spans the column on one line. */
export function HeroIntro() {
  return (
    <>
      <HeroPanel />
      <div className="@container relative z-20 -mt-8 flex flex-col gap-8 rounded-t-panel bg-surface px-5 pt-10 pb-12 sm:px-8 lg:absolute lg:top-[17%] lg:right-12 lg:bottom-10 lg:left-[calc(51%+var(--portrait-width)*0.36)] lg:mt-0 lg:justify-between lg:gap-4 lg:bg-transparent lg:p-0 xl:left-[calc(51%+var(--portrait-width)*0.4)]">
        <div className="max-w-xl lg:max-w-none">
          <div data-reveal="intro" style={delay({ entrance: 250 })}>
            <Badge>
              <MapPinIcon className="size-4 text-accent" />
              {siteConfig.location}
            </Badge>
          </div>
          <h2
            data-reveal="intro"
            style={delay({ entrance: 320 })}
            className="mt-5 text-[clamp(1.5rem,10.8cqw,3.75rem)] leading-[1.1] font-medium tracking-[-0.03em] lg:mt-[min(2svh,1.25rem)]"
          >
            Oi, eu sou o <span className="text-accent">{siteConfig.name}</span>.
          </h2>
          <p
            data-reveal="intro"
            style={delay({ entrance: 390 })}
            className="mt-3 text-[clamp(1.125rem,4cqw,1.5rem)] leading-[1.4] text-pretty text-ink-muted"
          >
            <span className="font-medium text-ink">
              Full stack há mais de 6 anos
            </span>
            , crio sistemas web e automatizo processos que tomam tempo da equipe.
          </p>

          {/* Kept close to the text so it ends above the shoulder line. */}
          <ol
            data-reveal="intro"
            style={delay({ entrance: 460 })}
            className="mt-7 divide-y divide-line border-y border-line text-[clamp(0.875rem,4.6cqw,1.125rem)] leading-snug lg:mt-[min(2.6svh,1.75rem)]"
          >
            {steps.map(({ title, detail }, index) => (
              <li
                key={title}
                data-reveal="step"
                style={delay({ entrance: 530 + index * 70, shown: index * 90 })}
                className="flex items-baseline justify-between gap-3 py-3 lg:py-[clamp(0.5rem,1.2svh,0.75rem)]"
              >
                <span className="font-medium">
                  <span aria-hidden="true" className="mr-3 text-accent tabular-nums">
                    {index + 1}
                  </span>
                  {title}
                </span>
                <span className="text-right text-ink-muted">{detail}</span>
              </li>
            ))}
          </ol>
        </div>

        <ContactCard />
      </div>
    </>
  );
}
