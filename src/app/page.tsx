import Link from "next/link";
import { profile } from "@/data/profile";
import { allTags, projects } from "@/data/projects";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Tag } from "@/components/Tag";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  const sorted = [...projects].sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured) || b.year.localeCompare(a.year),
  );

  return (
    <>
      {/* Portada */}
      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-32">
        <p className="font-mono text-sm text-accent">
          {profile.role} · {profile.universityShort}
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-6xl">
          Hola, soy {profile.name}.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted text-pretty sm:text-xl">{profile.tagline}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="#proyectos"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-accent px-6 font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Ver mis proyectos
          </Link>
          <Link
            href="#contacto"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-border px-6 font-medium transition-colors hover:bg-surface"
          >
            Contáctame
          </Link>
        </div>
      </section>

      <Section id="sobre-mi" title="Sobre mí">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
          <div className="space-y-4 text-muted leading-relaxed">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="space-y-4 rounded-xl border border-border bg-surface p-5 text-sm">
            <div>
              <dt className="text-muted">Universidad</dt>
              <dd className="font-medium">{profile.university}</dd>
            </div>
            <div>
              <dt className="text-muted">Ubicación</dt>
              <dd className="font-medium">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-muted">Proyectos</dt>
              <dd className="font-medium">{projects.length}</dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section id="proyectos" title="Proyectos">
        <ProjectGrid projects={sorted} tags={allTags} />
      </Section>

      <Section id="habilidades" title="Habilidades">
        <div className="grid gap-8 sm:grid-cols-2">
          {profile.skills.map((s) => (
            <div key={s.group}>
              <h3 className="font-medium">{s.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="contacto" title="Contacto">
        <p className="max-w-2xl text-muted">
          Estoy abierto a prácticas profesionales, colaboraciones y nuevas oportunidades. ¡No dudes en escribirme!
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-12 items-center justify-center rounded-lg bg-accent px-6 font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            {profile.email}
          </a>
          {profile.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-border px-6 font-medium transition-colors hover:bg-surface"
            >
              {link.label}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
