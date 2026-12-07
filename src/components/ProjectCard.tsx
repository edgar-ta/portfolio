import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectCover } from "./ProjectCover";
import { Tag } from "./Tag";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-shadow hover:shadow-lg focus-within:shadow-lg">
      <div className="relative aspect-[16/9] overflow-hidden bg-surface">
        <ProjectCover project={project} />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-xs text-muted">
          {project.course} · {project.year}
        </p>
        <h3 className="text-lg font-semibold leading-snug">
          {/* El ::after hace que toda la tarjeta sea clicable con un solo enlace. */}
          <Link href={`/proyectos/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="text-sm text-muted">{project.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-2" aria-label="Tecnologías">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
