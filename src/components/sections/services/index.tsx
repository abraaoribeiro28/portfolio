import type { CSSProperties } from "react";
import { Badge } from "@/components/ui/badge";
import { SectionMotion } from "@/components/ui/section-motion";
import { services } from "@/config/site";
import { ServiceFolder } from "./service-folder";
import "./services.css";

/**
 * Folders with side-by-side tabs. Where `services.css` can pin them, each one
 * slides over the last and the tabs line up; otherwise they are a plain list.
 */
export function Services() {
  return (
    <SectionMotion
      id="servicos"
      labelledBy="services-title"
      reveal='[data-services="title"], [data-services="part"], [data-services="art"]'
      className="@container bg-surface"
    >
      <header className="flex flex-col gap-4 px-5 pt-12 pb-10 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:px-12 lg:pt-20 lg:pb-12">
        <div>
          <div data-services="part">
            <Badge>Serviços</Badge>
          </div>
          <h2
            id="services-title"
            className="mt-4 text-[clamp(2rem,9vw,3.75rem)] leading-[1.05] font-medium tracking-[-0.035em] lg:whitespace-nowrap"
          >
            {/* Masks the title while it slides up, descenders included. */}
            <span className="-mb-[0.16em] block overflow-clip pb-[0.16em]">
              <span data-services="title" className="block">
                Como eu posso <span className="text-accent">ajudar</span>
              </span>
            </span>
          </h2>
        </div>
        <p
          data-services="part"
          className="max-w-md text-pretty text-ink-muted lg:text-lg"
        >
          Do primeiro rascunho ao projeto no ar. Escolha por onde começar, ou
          me conte a ideia e eu proponho o caminho.
        </p>
      </header>

      <div
        data-services="stack"
        className="relative mx-3"
        style={{ "--count": services.length } as CSSProperties}
      >
        <ul data-services="list">
          {services.map((service, index) => (
            <li
              key={service.id}
              data-services="folder"
              style={{ "--index": index } as CSSProperties}
            >
              <ServiceFolder
                service={service}
                isFirst={index === 0}
                isLast={index === services.length - 1}
              />
            </li>
          ))}
        </ul>
        {/* Link targets. A pinned folder is always on screen, so the browser
            would not scroll to it; these stay where each folder starts. */}
        {services.map(({ anchor }, index) => (
          <span
            key={anchor}
            id={anchor}
            data-services="anchor"
            style={{ "--index": index } as CSSProperties}
          />
        ))}
      </div>
    </SectionMotion>
  );
}
