const footerNav = [
  { label: "Story", href: "#about" },
  { label: "Capabilities", href: "#services" },
  { label: "Collections", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[rgba(18,12,10,0.98)] text-[color:var(--color-sand-300)]">
      <div className="mx-auto max-w-[90rem] px-6 py-10 lg:px-8 lg:py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-[1rem] border border-white/10 bg-[linear-gradient(145deg,#9e4d2e,#603120)]">
                <span className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0_11px,rgba(255,255,255,0.18)_11px_12px),repeating-linear-gradient(90deg,transparent_0_22px,rgba(255,255,255,0.15)_22px_23px)] opacity-55" />
                <span className="relative font-serif text-lg font-semibold text-white">
                  D
                </span>
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold text-white">
                  Diener Brick
                </p>
                <p className="text-[0.72rem] uppercase tracking-[0.3em] text-[color:var(--color-brass-300)]">
                  Company
                </p>
              </div>
            </div>

            <p className="mt-5 text-base leading-7 text-[color:var(--color-sand-300)]">
              Architectural brick, block, cast stone, and mortar guidance from
              Collingswood, New Jersey since 1925.
            </p>
          </div>

          <nav className="flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-sand-400)]">
            {footerNav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/8 pt-6 text-sm text-[color:var(--color-sand-500)] sm:flex-row sm:items-center sm:justify-between">
          <p>W Cuthbert Blvd. & Park Ave., Collingswood, NJ 08108</p>
          <p>&copy; {new Date().getFullYear()} Diener Brick Company</p>
        </div>
      </div>
    </footer>
  );
}
