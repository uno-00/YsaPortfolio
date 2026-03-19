"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#expertise", label: "Expertise" },
  { href: "#experience", label: "Experience" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0)
          );

        if (visible[0]?.target) {
          setActiveSectionId((visible[0].target as HTMLElement).id);
        }
      },
      {
        // Account for sticky navbar height and prefer whichever section is more centered.
        rootMargin: "-88px 0px -60% 0px",
        threshold: [0.15, 0.35, 0.5, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors duration-300 uppercase tracking-wide"
        >
          <span className="h-2 w-2 shrink-0 rounded-sm bg-accent" aria-hidden />
          Ysa Victorio
        </Link>
        <div className="flex items-center gap-1 sm:gap-8">
          {navLinks.map((link) => (
            (() => {
              const id = link.href.replace("#", "");
              const isActive = activeSectionId === id;

              return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "hidden sm:inline-block uppercase tracking-wider border-b-2 pb-0.5 text-xs sm:text-sm transition-[color,border-color] duration-300 ease-out",
                isActive
                  ? "text-foreground border-accent"
                  : "text-muted-foreground border-transparent hover:text-accent hover:border-accent"
              )}
            >
              {link.label}
            </Link>
              );
            })()
          ))}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="sm:hidden p-2 text-muted-foreground hover:text-foreground"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <div
        className={cn(
          "sm:hidden border-t border-border bg-background",
          mobileOpen ? "block" : "hidden"
        )}
      >
        <div className="mx-auto max-w-5xl px-6 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            (() => {
              const id = link.href.replace("#", "");
              const isActive = activeSectionId === id;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "text-sm transition-colors duration-300",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-accent"
                  )}
                >
                  {link.label}
                </Link>
              );
            })()
          ))}
        </div>
      </div>
    </header>
  );
}
