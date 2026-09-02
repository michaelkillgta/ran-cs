"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ArrowUpRight, Menu, X } from "lucide-react";

const items = [
  { to: "/", label: "Home" },
  { to: "/what-we-do", label: "What We Do" },
  { to: "/who-we-are", label: "Who We Are" },
  { to: "/knowledge", label: "Knowledge" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 overflow-visible transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-[0_10px_28px_-20px_rgba(21,36,78,0.45)]"
          : "bg-background border-b border-border/80"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-[4.5rem] sm:px-6 lg:h-[5.5rem] lg:px-10">
        <div className="min-w-0 self-center lg:self-start lg:pt-2">
          <Logo />
        </div>
        <nav className="hidden lg:flex items-center gap-1">
          {items.map((it) => (
            <Link
              key={it.to}
              href={it.to}
              className={`group relative px-4 py-2 text-[15px] transition-colors ${
                pathname === it.to ? "text-foreground font-medium" : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {it.label}
              <span className={`pointer-events-none absolute left-4 right-4 -bottom-0.5 h-0.5 bg-accent origin-left transition-transform duration-300 ${pathname === it.to ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center gap-2 border border-primary bg-primary text-primary-foreground px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-300"
          >
            Initiate Consultation
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center border border-border"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="relative z-[70] border-t border-border bg-background lg:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {items.map((it) => (
              <Link
                key={it.to}
                href={it.to}
                onClick={() => setOpen(false)}
                className={`border-b border-border/50 py-3 text-base ${
                  pathname === it.to ? "text-foreground font-medium" : "text-foreground/80"
                }`}
              >
                {it.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 bg-primary px-4 py-3 text-sm font-medium uppercase tracking-[0.15em] text-primary-foreground"
            >
              Initiate Consultation
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
