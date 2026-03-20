import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/brickhero.jpeg"
        alt="Brick masonry architecture"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-mortar-900/85 via-stone-900/75 to-brick-900/70" />
      {/* Warm bottom overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-brick-900/30 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-brick-300">
            Est. 1925
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Premium Brick and Masonry Solutions Since 1925
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-300 sm:text-xl">
            Servicing Architects, Contractors, Owners, and Developers across PA,
            NJ, and DE with the finest brick, specialty block, cast stone, and
            mortar.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-md bg-brick-500 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-brick-600"
            >
              View Products
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md border-2 border-white/30 bg-white/5 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              Get Technical Assistance
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
