"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./logo";

const NAV = [
  { href: "/sujets/", label: "Les sujets" },
  { href: "/numeros/", label: "Numéros d’aide" },
  { href: "/a-propos/", label: "À propos" },
];

function isActive(pathname: string, href: string) {
  const base = href.replace(/\/$/, "");
  return pathname === base || pathname.startsWith(`${base}/`);
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-trait/80 bg-brume/92 backdrop-blur-md">
      <div className="container-tkt flex h-16 items-center gap-4">
        <Logo />

        <nav aria-label="Navigation principale" className="ml-6 hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-3.5 py-2 text-[0.97rem] font-medium transition-colors ${
                      active ? "bg-white text-nuit ring-1 ring-trait" : "text-gris hover:text-nuit"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link href="/numeros/" className="btn btn-sm btn-warm">
            <Phone size={17} aria-hidden="true" />
            <span>
              Parler<span className="hidden sm:inline"> à quelqu’un</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-nuit ring-1 ring-trait ring-inset md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="menu-mobile" aria-label="Navigation principale" hidden={!open} className="border-t border-trait bg-brume md:hidden">
        <ul className="container-tkt py-2">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="flex border-b border-trait/70 py-3.5 font-semibold font-semiwide last:border-0 aria-[current=page]:text-prune"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
