import Link from "next/link";
import type { ReactNode } from "react";
import Logo from "../Logo";

export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="flex min-h-svh flex-col bg-white">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" aria-label="SariTally home">
          <Logo />
        </Link>
        <Link href="/" className="text-sm text-body hover:text-ink">
          Bumalik sa home
        </Link>
      </header>

      <main className="flex flex-1 items-start justify-center px-6 pb-16 pt-8 sm:items-center sm:pt-0">
        <div className="settle w-full max-w-[420px]">
          <h1 className="text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">{title}</h1>
          <p className="mt-2 text-body">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-sm text-body">{footer}</p>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-6xl px-6 py-6 text-xs text-faint">
        © 2026 SariTally ·{" "}
        <a href="#" className="hover:text-ink">Mga tuntunin</a> ·{" "}
        <a href="#" className="hover:text-ink">Privacy</a>
      </footer>
    </div>
  );
}
