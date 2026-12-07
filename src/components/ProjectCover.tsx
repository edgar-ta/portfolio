import Image from "next/image";
import type { Project } from "@/data/projects";

// Muestra la captura del proyecto o una portada generada con sus iniciales.
export function ProjectCover({ project, preload = false }: { project: Project; preload?: boolean }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`Captura de pantalla de ${project.title}`}
        fill
        sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
        preload={preload}
      />
    );
  }

  const initials = project.title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500/25 via-sky-500/15 to-emerald-500/25"
    >
      <span className="text-4xl font-semibold tracking-tight text-foreground/70">{initials}</span>
    </div>
  );
}
