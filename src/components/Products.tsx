import Image from "next/image";

const products = [
  {
    title: "Face Brick",
    description:
      "A sustainable, colorfast, and versatile option available in the Tri-State area's most complete offering of patterns, colors, textures, and sizes.",
    image: "/facebrick_22.jpg",
    accent: "bg-brick-500",
  },
  {
    title: "Molded & Handmade Brick",
    description:
      "Authentic colonial aesthetics crafted locally in traditional wood-framed boxes, available in diverse sizes, colors, and textures.",
    image: "/MoldedColonial.jpg",
    accent: "bg-brick-600",
  },
  {
    title: "Thin Brick & Wall Systems",
    description:
      "Solutions for the fastest-growing market in masonry, ideal for PCI precast applications or traditional building makeovers.",
    image: "/thinkbrick.jpg",
    accent: "bg-brick-700",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brick-500">
            Our Products
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-stone-900 sm:text-4xl">
            Products
          </h2>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-stone-50 transition-all hover:shadow-lg hover:shadow-brick-100/50"
            >
              {/* Product image */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/20 to-transparent" />
              </div>

              {/* Accent bar */}
              <div className={`h-1 ${product.accent}`} />

              <div className="p-8">
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  {product.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-stone-500">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
