import Link from "next/link";

const footerNav = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/#products" },
  { label: "Manufacturers", href: "/manufacturers" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-mortar-900 text-stone-400">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Brand */}
          <div>
            <Link href="/" className="flex flex-col leading-tight">
              <span className="font-serif text-lg font-bold text-white">
                Diener Brick
              </span>
              <span className="text-xs tracking-widest uppercase text-stone-500">
                Company
              </span>
            </Link>
            <p className="mt-3 text-sm text-stone-500">
              W Cuthbert Blvd. &amp; Park Ave., Collingswood, NJ 08108
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-stone-800 pt-8 text-center text-xs text-stone-600">
          &copy; {new Date().getFullYear()} Diener Brick Company. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
