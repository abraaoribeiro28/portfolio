import type { CSSProperties } from "react";
import { DownloadIcon } from "@/components/ui/icons";
import { career, resume } from "@/config/site";
import { CareerStep } from "./career-step";

/** Rows each step takes: one more at a time, up to the top of the panel. */
const rises = [
  "lg:row-start-3",
  "lg:row-start-2 lg:row-end-4",
  "lg:row-start-1 lg:row-end-4",
] as const;

export function CareerStairs() {
  return (
    // `contents` puts the steps on the panel's grid. Safari drops the list
    // meaning along with the box, so the role is set again.
    <ol
      role="list"
      aria-label="Trajetória"
      className="overflow-clip rounded-panel text-white max-lg:bg-ember-climb lg:contents"
    >
      {career.map((job, index) => (
        <li
          key={job.company}
          data-about="step"
          style={{ "--index": index } as CSSProperties}
          className={`relative flex flex-col px-5 py-7 border-white/15 max-lg:not-first:border-t sm:px-8 lg:px-9 lg:py-9 ${rises[index]}`}
        >
          <CareerStep job={job} />
          {index === career.length - 1 && (
            <a
              href={resume.href}
              download={resume.fileName}
              className="group mt-7 inline-flex min-h-12 w-fit items-center gap-4 rounded-full bg-white py-1 pr-1 pl-6 font-medium text-ink transition-colors hover:bg-ink hover:text-white"
            >
              Baixar currículo
              <span className="grid size-10 place-items-center rounded-full bg-accent text-white">
                <DownloadIcon className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </span>
            </a>
          )}
          <StepEdge isFirst={index === 0} isLast={index === career.length - 1} />
        </li>
      ))}
    </ol>
  );
}

/**
 * Outline of a step: the white area above it and the rounded corner where the
 * step begins. To make the step rise, `about.css` slides the outline up over it.
 */
function StepEdge({ isFirst, isLast }: { isFirst: boolean; isLast: boolean }) {
  return (
    <span
      aria-hidden="true"
      data-about="edge"
      className="pointer-events-none absolute inset-0 hidden [--round:2.75rem] lg:block"
    >
      <span
        className={`absolute inset-x-0 bottom-full h-[60rem] bg-surface ${isFirst ? "" : "-left-px"} ${isLast ? "" : "rounded-br-(--round)"}`}
      />
      <span className="absolute -top-px -left-px size-(--round) bg-[radial-gradient(circle_at_100%_100%,transparent_calc(var(--round)-0.5px),var(--color-surface)_calc(var(--round)+0.5px))]" />
    </span>
  );
}
