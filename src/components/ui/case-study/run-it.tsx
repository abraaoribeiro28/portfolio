import type { ReactNode } from "react";
import { ArrowRightIcon, GitHubIcon } from "@/components/ui/icons";
import { SectionMotion } from "@/components/ui/section-motion";
import { homeAnchor } from "@/config/site";
import { CaseHeading } from "./case-heading";
import { Notes, type Note } from "./notes";
import { CASE_PARTS } from "./parts";

type RunItProps = {
  repository: string;
  commands: readonly string[];
  notes: readonly Note[];
  /** How the project is installed, in a sentence or two. */
  children: ReactNode;
};

export function RunIt({ repository, commands, notes, children }: RunItProps) {
  return (
    <SectionMotion
      id="instalar"
      labelledBy="run-title"
      reveal={CASE_PARTS}
      className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <CaseHeading
            id="run-title"
            badge="Código aberto"
            title={
              <>
                Rode na <span className="text-accent">sua máquina</span>
              </>
            }
          >
            {children}
          </CaseHeading>
          <div data-case="part" className="mt-7 flex flex-wrap gap-3">
            <a
              href={repository}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center gap-3 rounded-full bg-accent px-7 font-medium text-white transition-colors hover:bg-ink"
            >
              <GitHubIcon className="size-5" />
              Abrir no GitHub
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <a
              href={homeAnchor("projetos")}
              className="group inline-flex min-h-14 items-center gap-3 rounded-full border border-ink/25 px-7 font-medium transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              <ArrowRightIcon className="size-5 rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
              Ver outros projetos
            </a>
          </div>
        </div>
        {/* `min-w-0` lets the long command scroll instead of widening the page. */}
        <div className="min-w-0">
          <div data-case="part" className="overflow-clip rounded-panel bg-ink text-white shadow-card">
            <p className="border-b border-white/15 px-5 py-3 text-sm text-white/75 lg:px-7">
              Terminal
            </p>
            {/* Focusable, so a keyboard can scroll the long address. */}
            <pre
              tabIndex={0}
              aria-label="Comandos de instalação"
              className="overflow-x-auto px-5 py-5 font-mono text-sm leading-loose focus-visible:-outline-offset-4 lg:px-7 lg:py-6 lg:text-base lg:leading-loose"
            >
              <code>
                {commands.map((command) => (
                  <span key={command} className="block">
                    {command}
                  </span>
                ))}
              </code>
            </pre>
          </div>
          <Notes notes={notes} className="mt-8 sm:grid-cols-2" />
        </div>
      </div>
    </SectionMotion>
  );
}
