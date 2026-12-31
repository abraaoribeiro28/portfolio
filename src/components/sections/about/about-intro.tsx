import type { CSSProperties } from "react";
import { Badge } from "@/components/ui/badge";
import { GraduationIcon } from "@/components/ui/icons";
import { education } from "@/config/site";

/** Lit one after the other while the paragraph scrolls up the screen. */
const statement = [
  "Para mim, software bom quase não aparece: ",
  "abre rápido, ",
  "dispensa manual ",
  "e não acorda ninguém de madrugada. ",
  "Escrevo cada parte pensando em quem vai usar ",
  "e em quem vai mexer no código depois de mim.",
] as const;

export function AboutIntro() {
  return (
    <>
      <div className="z-20 px-2 sm:px-5 lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:pr-12 lg:pb-10 lg:pl-9">
        <div data-about="part">
          <Badge>Sobre</Badge>
        </div>
        <h2
          id="about-title"
          className="mt-4 text-[clamp(2rem,9vw,3.75rem)] leading-[1.05] font-medium tracking-[-0.035em] text-balance"
        >
          {/* Masks the title while it slides up, descenders included. */}
          <span className="-mb-[0.16em] block overflow-clip pb-[0.16em]">
            <span data-about="title" className="block">
              Quem está por trás do <span className="text-accent">código</span>
            </span>
          </span>
        </h2>
        <p
          data-about="statement"
          className="mt-6 max-w-3xl text-[clamp(1.25rem,5.4vw,1.75rem)] leading-[1.35] tracking-[-0.015em] text-pretty lg:text-[clamp(1.25rem,2vw,1.75rem)]"
        >
          {statement.map((phrase, index) => (
            <span
              key={phrase}
              data-about="phrase"
              style={{ "--index": index } as CSSProperties}
            >
              {phrase}
            </span>
          ))}
        </p>
      </div>

      {/* Sits in the notch above the lowest step. */}
      <p
        data-about="part"
        className="z-20 mt-6 flex items-start gap-3 px-2 pb-8 text-sm leading-snug text-ink-muted sm:px-5 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:pr-12 lg:pl-9"
      >
        <GraduationIcon className="size-5 shrink-0 text-accent" />
        <span>
          <span className="sr-only">Formação: </span>
          <span className="font-medium text-ink">{education.course}</span>
          <br />
          {education.school}, {education.year}
        </span>
      </p>
    </>
  );
}
