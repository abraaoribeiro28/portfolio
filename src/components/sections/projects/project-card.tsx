import { ArrowRightIcon } from "@/components/ui/icons";
import type { Project } from "@/config/site";
import { ProjectCover } from "./project-cover";

type ProjectCardProps = {
  project: Project;
  /** Position in the list, which picks the placeholder color. */
  position: number;
};

export function ProjectCard({ project, position }: ProjectCardProps) {
  const { name, sector, description, tags, cover, href } = project;
  const isExternal = href?.startsWith("http");

  return (
    <article data-enter="card" className="group relative flex h-full flex-col">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-panel">
        <ProjectCover cover={cover} position={position} />
      </div>
      <div className="px-1 pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-ink-muted">{sector}</p>
            <h3 className="mt-1 text-2xl leading-tight font-medium tracking-[-0.025em] transition-colors duration-300 group-data-hovered:text-accent">
              {href ? (
                // Stretched over the card, so the cover is clickable too. A plain
                // anchor also for pages of this site: it adds no script to the home.
                <a
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="after:absolute after:inset-0 after:rounded-panel focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-current"
                >
                  {name}
                  {isExternal && (
                    <span className="sr-only"> (abre em nova aba)</span>
                  )}
                </a>
              ) : (
                name
              )}
            </h3>
          </div>
          {href && (
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-accent transition-colors duration-300 group-data-hovered:border-accent group-data-hovered:bg-accent group-data-hovered:text-white"
            >
              <ArrowRightIcon className={`size-5 transition-transform duration-300 ${isExternal ? "-rotate-45 group-data-hovered:rotate-0" : "group-data-hovered:translate-x-0.5"}`} />
            </span>
          )}
        </div>
        <p className="mt-1.5 leading-snug text-pretty text-ink-muted">
          {description}
        </p>
        <ul
          aria-label="Tecnologias e recursos"
          className="mt-3 flex flex-wrap gap-1.5"
        >
          {tags.map((label) => (
            <li
              key={label}
              className="rounded-full border border-line px-3 py-1 text-[0.8125rem]"
            >
              {label}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
