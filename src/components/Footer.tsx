import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {profile.copyrightYear} {profile.name}
        </p>
        <p>Hecho con Next.js y Tailwind CSS</p>
      </div>
    </footer>
  );
}
