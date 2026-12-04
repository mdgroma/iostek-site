"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const NAV = [
  { href: "/servizi", label: "Servizi" },
  { href: "/#ai", label: "AI in azienda" },
  { href: "/#esperienza", label: "Esperienza" },
  { href: "/clienti", label: "Clienti e prodotti" },
  { href: "/contatti", label: "Contatti" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  // Chiude il menu mobile con Esc.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Le landing di campagna (es. /bando-ai-fvg) hanno una loro intestazione dedicata.
  if (path.startsWith("/bando")) return null;

  const isActive = (href: string) => !href.includes("#") && path === href;

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-paper/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" aria-label="iOStek — home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-500 md:flex">
          {NAV.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className={isActive(i.href) ? "text-ink" : "transition-colors hover:text-ink"}
            >
              {i.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/contatti"
            onClick={() => setOpen(false)}
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper transition-transform hover:scale-[1.03]"
          >
            Parliamone
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Chiudi il menu" : "Apri il menu"}
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 md:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Menu" className="border-t border-ink/5 bg-paper md:hidden">
          <ul className="mx-auto max-w-6xl px-6 py-2">
            {NAV.map((i) => (
              <li key={i.href} className="border-b border-ink/5 last:border-b-0">
                <Link
                  href={i.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-12 items-center text-base font-medium ${isActive(i.href) ? "text-accent-deep" : "text-ink"}`}
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
