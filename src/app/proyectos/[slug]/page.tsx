import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { ProjectCover } from "@/components/ProjectCover";
import { Tag } from "@/components/Tag";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage(props: PageProps<"/proyectos/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-20">
      <Link href="/#proyectos" className="inline-flex items-center gap-1 py-2 text-sm text-muted hover:text-foreground">
        <span aria-hidden="true">←</span> Todos los proyectos
      </Link>

      <header className="mt-6">
        <p className="text-sm text-muted">
          {project.course} · {project.year}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-lg text-muted">{project.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologías">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
      </header>

      <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-surface">
        <ProjectCover project={project} preload />
      </div>

      <div className="mt-10 space-y-4 leading-relaxed">
        {project.description.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {project.role && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">Mi rol</h2>
          <p className="mt-3 text-muted">{project.role}</p>
        </section>
      )}

      {project.highlights && project.highlights.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">Características</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted marker:text-accent">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>
      )}

      {(project.repos?.length || project.liveUrl) && (
        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-accent px-6 font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Ver sitio en vivo<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          )}
          {project.repos?.map((repo) => (
            <a
              key={repo.href}
              href={repo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-border px-6 font-medium transition-colors hover:bg-surface"
            >
              {repo.label}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
