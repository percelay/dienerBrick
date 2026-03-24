"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Story", href: "#about" },
  { label: "Capabilities", href: "#services" },
  { label: "Collections", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[color:rgba(70,42,29,0.08)] bg-[rgba(249,243,235,0.82)] backdrop-blur-xl">
      <div className="hidden border-b border-[color:rgba(70,42,29,0.08)] sm:block">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between px-6 py-3 lg:px-8">
          <p className="eyebrow text-[color:var(--color-brick-600)]">
            Architectural masonry advisory and supply since 1925
          </p>
          <p className="text-xs uppercase tracking-[0.26em] text-[color:var(--color-ink-500)]">
            Collingswood, New Jersey / Serving PA, NJ, and DE
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-6 px-6 py-4 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-[1.1rem] border border-white/10 bg-[linear-gradient(145deg,#9e4d2e,#603120)] shadow-[0_20px_40px_rgba(48,25,16,0.2)]">
            <span className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0_12px,rgba(255,255,255,0.18)_12px_13px),repeating-linear-gradient(90deg,transparent_0_24px,rgba(255,255,255,0.15)_24px_25px)] opacity-55" />
            <span className="relative font-serif text-xl font-semibold text-white">
              D
            </span>
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-[1.35rem] font-semibold tracking-[0.01em] text-[color:var(--color-ink-950)]">
              Diener Brick
            </span>
            <span className="text-[0.72rem] uppercase tracking-[0.3em] text-[color:var(--color-brick-500)]">
              Company
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-ink-600)] transition-colors hover:text-[color:var(--color-brick-600)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-[color:var(--color-brick-600)] px-5 py-3 text-sm font-semibold text-[color:var(--color-primary-foreground)] transition-transform duration-300 hover:-translate-y-0.5 md:inline-flex"
        >
          Request Technical Guidance
          <ArrowUpRight className="h-4 w-4" />
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:rgba(70,42,29,0.1)] text-[color:var(--color-ink-700)] md:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="border-t border-[color:rgba(70,42,29,0.08)] bg-[rgba(250,246,240,0.96)] px-6 pb-6 pt-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl border border-[color:rgba(70,42,29,0.08)] bg-white/50 px-5 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-ink-700)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--color-brick-600)] px-5 py-3 text-sm font-semibold text-[color:var(--color-primary-foreground)]"
            >
              Request Technical Guidance
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
