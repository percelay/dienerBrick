import { Building2, Handshake, Award } from "lucide-react";

const highlights = [
  {
    icon: Building2,
    label: "Founded 1925",
    detail: "Nearly a century of masonry expertise",
  },
  {
    icon: Handshake,
    label: "25+ Year Partnerships",
    detail: "Long-standing manufacturer relationships",
  },
  {
    icon: Award,
    label: "Expert Consulting",
    detail: "Deep product knowledge and personal attention",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Text */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brick-500">
              About Us
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-stone-900 sm:text-4xl">
              A Legacy of Excellence in Masonry
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-stone-600">
              Founded in 1925 by L.W. Diener, Diener Brick Company is a leading
              supplier of commercial, architectural, and custom residential masonry
              products. Operating from our Design Center and Showroom in
              Collingswood, NJ, we pride ourselves on partnerships with top
              manufacturers that span over 25 years. We ensure successful projects
              through expert consulting, deep product knowledge, and personal
              attention to detail.
            </p>
          </div>

          {/* Highlights */}
          <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-xl border border-border bg-stone-50 p-6 transition-colors hover:border-brick-200"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brick-100 text-brick-600">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-stone-900">{item.label}</p>
                  <p className="mt-1 text-sm text-stone-500">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
