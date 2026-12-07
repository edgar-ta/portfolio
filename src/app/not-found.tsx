import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-32 text-center sm:px-8">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">Página no encontrada</h1>
      <p className="mt-4 text-muted">La página que buscas no existe.</p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-accent px-6 font-medium text-accent-foreground"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
