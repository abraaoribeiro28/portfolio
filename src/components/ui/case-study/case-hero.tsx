import type { ComponentType, ReactNode, SVGProps } from "react";
import { ArrowRightIcon, GitHubIcon } from "@/components/ui/icons";
import { PanelCurve } from "@/components/ui/panel-curve";
import { homeAnchor } from "@/config/site";

type CaseHeroProps = {
  name: string;
  lead: string;
  repository: string;
  /** What the project does best, not the stack. */
  highlights: readonly {
    Icon: ComponentType<SVGProps<SVGSVGElement>>;
    title: string;
    text: string;
  }[];
  /** Screens at the bottom, cropped by the panel. */
  children: ReactNode;
};

/** `--tab` follows the navigation width set in `SiteHeader`, as in the home hero. */
export function CaseHero({ name, lead, repository, highlights, children }: CaseHeroProps) {
  return (
    <section
      aria-labelledby="case-title"
      className="relative isolate overflow-clip bg-ember-night text-white lg:m-3 lg:mb-0 lg:rounded-panel lg:rounded-tr-none"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 hidden h-[4.25rem] w-(--tab) bg-surface [--curve:4.5rem] [--tab:23.25rem] lg:block xl:[--curve:6rem] xl:[--tab:26.25rem]"
      >
        <PanelCurve className="absolute top-0 right-full h-full w-(--curve) scale-y-[-1] fill-surface" />
      </div>
      <div
        aria-hidden="true"
        className="absolute top-24 -left-40 -z-10 size-96 rounded-full border-[5rem] border-white/4"
      />

      {/* On small screens the text spans the width, so the glow stays below it. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-3/4 bg-linear-to-b from-ink from-80% to-transparent sm:h-3/5 lg:hidden"
      />

      <div className="px-5 pt-28 sm:px-8 lg:px-9 lg:pt-36">
        <a
          href={homeAnchor("projetos")}
          className="group -ml-1 inline-flex min-h-11 items-center gap-2 rounded-full px-1 text-white/85 transition-colors hover:text-white"
        >
          <ArrowRightIcon className="size-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
          Todos os projetos
        </a>
        <div className="mt-2 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <div>
            <h1
              id="case-title"
              className="text-[clamp(3rem,14vw,5.5rem)] leading-[0.98] font-medium tracking-[-0.04em] lg:text-[clamp(4rem,7.4vw,7.5rem)]"
            >
              {name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-snug text-pretty text-white/85 lg:text-2xl">
              {lead}
            </p>
            <a
              href={repository}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-14 items-center gap-3 rounded-full bg-white px-7 font-medium text-ink transition-colors hover:bg-accent hover:text-white"
            >
              <GitHubIcon className="size-5" />
              Ver o código no GitHub
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <p className="mt-5 text-white/75">
              Projeto de estudo de código aberto, para rodar na sua máquina.
            </p>
          </div>
          <ul className="divide-y divide-white/20 border-y border-white/20">
            {highlights.map(({ Icon, title, text }) => (
              <li key={title} className="flex items-center gap-4 py-4">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent"
                >
                  <Icon className="size-6" />
                </span>
                <div>
                  <h2 className="text-lg leading-tight font-medium tracking-[-0.01em] lg:text-xl">
                    {title}
                  </h2>
                  <p className="mt-1 leading-snug text-pretty text-white/85">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* The panel crops the screen, as if it kept rising. `flow-root` keeps the
            negative margin inside, or it would pull the next section up. */}
        <div className="mt-10 flow-root lg:mt-14">{children}</div>
      </div>
    </section>
  );
}
