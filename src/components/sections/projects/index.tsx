import type { CSSProperties } from "react";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/config/site";
import { ProjectCard } from "./project-card";
import { ProjectsMotion } from "./projects-motion";
import "./projects.css";

/**
 * A plain staggered grid by default. When `projects.css` can pin it, scrolling
 * down moves the cards sideways and each new one comes in from the bottom corner.
 */
export function Projects() {
  return (
    <ProjectsMotion
      id="projetos"
      labelledBy="projects-title"
      className="@container bg-surface"
    >
      <div
        data-projects="runway"
        style={{ "--count": projects.length } as CSSProperties}
      >
        <div
          data-projects="stage"
          className="flex flex-col justify-center gap-8 px-(--edge) py-16 lg:gap-10"
        >
          <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <div data-enter>
                <Badge>Projetos</Badge>
              </div>
              <h2
                id="projects-title"
                className="mt-4 text-[clamp(2rem,9vw,3.75rem)] leading-[1.05] font-medium tracking-[-0.035em] lg:whitespace-nowrap"
              >
                {/* Masks the title while it slides up, descenders included. */}
                <span className="-mb-[0.16em] block overflow-clip pb-[0.16em]">
                  <span data-enter="title" className="block">
                    O que eu já <span className="text-accent">construí</span>
                  </span>
                </span>
              </h2>
            </div>
            <p
              data-projects="intro"
              data-enter
              className="max-w-md text-pretty text-ink-muted lg:text-lg"
            >
              Sistemas que levei da ideia até a produção, cada um para resolver
              um problema específico.
            </p>
          </header>

          <ul data-projects="track" className="grid gap-(--gap)">
            {projects.map((project, index) => (
              <li
                key={project.name}
                data-projects="card"
                style={{ "--index": index } as CSSProperties}
              >
                <ProjectCard project={project} position={index} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ProjectsMotion>
  );
}
