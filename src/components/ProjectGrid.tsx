"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectGrid({ projects, tags }: { projects: Project[]; tags: string[] }) {
  const [active, setActive] = useState<string | null>(null);
  const visible = active ? projects.filter((p) => p.tags.includes(active)) : projects;

  const filters = [null, ...tags];

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrar proyectos por tecnología"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {filters.map((tag) => {
          const selected = active === tag;
          return (
            <button
              key={tag ?? "all"}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(tag)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
                selected
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border text-muted hover:border-foreground/40 hover:text-foreground"
              }`}
            >
              {tag ?? "Todos"}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Mostrando {visible.length} {visible.length === 1 ? "proyecto" : "proyectos"}
      </p>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {visible.map((project) => (
          <li key={project.slug} className="flex">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}
