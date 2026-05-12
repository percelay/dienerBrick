import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background image — no tint */}
      <Image
        src="/brickhero.jpeg"
        alt="Brick masonry architecture"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 py-24 lg:px-8">
        <div
          className="max-w-3xl text-left rounded-2xl bg-mortar-900/80 backdrop-blur-sm px-8 py-10 sm:px-12 sm:py-14"
        >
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
