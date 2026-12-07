"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const links = [
  { href: "#compare", label: "Notebook vs. app" },
  { href: "#pricing", label: "Presyo" },
  { href: "#faq", label: "Mga tanong" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <div
      aria-hidden
      onClick={close}
      className={`fixed inset-0 z-20 bg-ink/25 transition-opacity duration-300 md:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
    />
    <header className="sticky top-0 z-30 border-b border-line bg-white/92 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a href="#" aria-label="SariTally home">
          <Logo />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-body transition-colors hover:bg-wash hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <a href="/login" className="ml-3 rounded-full px-3.5 py-2 text-sm font-semibold text-ink hover:bg-wash">
            Mag-log in
          </a>
          <a
            href="/register"
            className="rounded-full bg-leaf px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-leaf-dark"
          >
            Magsimula nang libre
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Isara ang menu" : "Buksan ang menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-wash text-ink md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        data-open={open}
        className="menu-panel absolute inset-x-3 top-[calc(100%+0.25rem)] rounded-3xl border border-line bg-white p-3 shadow-[0_24px_48px_-20px_rgba(21,24,26,0.35)] md:hidden"
      >
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close} className="block rounded-2xl px-4 py-3.5 text-lg font-semibold text-ink active:bg-wash">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-3">
          <a href="/login" onClick={close} className="rounded-full bg-wash px-4 py-3 text-center text-sm font-semibold text-ink">
            Mag-log in
          </a>
          <a href="/register" onClick={close} className="rounded-full bg-leaf px-4 py-3 text-center text-sm font-semibold text-white">
            Magsimula nang libre
          </a>
        </div>
      </div>
    </header>
    </>
  );
}
