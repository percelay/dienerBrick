import PhotoPlaceholder from "@/components/PhotoPlaceholder";

const collections = [
  {
    label: "Commercial and Institutional",
    title: "Face Brick",
    description:
      "A sustainable, colorfast, and versatile category with a broad offering of patterns, colors, textures, and sizes for projects that need range without compromise.",
    details: ["Broad texture range", "Color-matched blends", "Multiple size options"],
  },
  {
    label: "Historic and Character-Rich",
    title: "Molded and Handmade Brick",
    description:
      "Traditional, wood-molded character with the visual depth clients want when the goal is warmth, irregularity, and a more human finish.",
    details: ["Old-world character", "Regional production", "Distinctive surface variation"],
  },
  {
    label: "Adaptive and Modern Systems",
    title: "Thin Brick and Wall Systems",
    description:
      "A fast-moving category for precast, retrofit, and new applications where masonry expression is needed without the same wall assembly.",
    details: ["Ideal for retrofits", "Precast friendly", "Efficient installation paths"],
  },
];

const extendedPalette = [
  "Specialty Block",
  "Cast Stone",
  "Mortar Systems",
  "Matching Existing Masonry",
];

export default function Products() {
  return (
    <section id="products" className="scroll-mt-28 py-24 lg:py-32">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-end">
          <div>
            <p className="eyebrow text-[color:var(--color-brick-500)]">
              Collections
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[color:var(--color-ink-950)] sm:text-5xl">
              Materials that hold up at street level and in close detail.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[color:var(--color-ink-600)]">
              The offering is curated for teams who care how the building reads
              from forty feet away and four inches away, whether the brief calls
              for quiet precision or deeper handmade character.
            </p>
          </div>

          <PhotoPlaceholder
            tone="light"
            eyebrow="Photo position 04"
            title="Material library wall"
            brief="Required photo: a straight-on view of an impeccably organized wall of brick, block, cast stone, and mortar samples."
            imageSrc="/branch2/brick material board.jpg"
            imageAlt="Brick and masonry material sample board display"
            className="min-h-[18rem]"
          />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {collections.map((collection, index) => (
            <article
              key={collection.title}
              className="section-panel flex h-full flex-col px-6 py-7 transition-transform duration-500 hover:-translate-y-1 sm:px-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="eyebrow text-[color:var(--color-brick-500)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-[color:rgba(70,42,29,0.08)] bg-white/65 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-ink-600)]">
                  {collection.label}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-3xl font-semibold text-[color:var(--color-ink-950)]">
                {collection.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-[color:var(--color-ink-600)]">
                {collection.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {collection.details.map((detail) => (
                  <span
                    key={detail}
                    className="rounded-full bg-[rgba(158,77,46,0.08)] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--color-brick-600)]"
                  >
                    {detail}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="section-panel mt-8 px-6 py-6 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow text-[color:var(--color-brick-500)]">
                Extended Palette
              </p>
              <p className="mt-3 max-w-2xl text-base leading-7 text-[color:var(--color-ink-600)]">
                When the wall needs more than a single product category, Diener
                supports the full material conversation around block, cast stone,
                mortar, and the challenge of matching what already exists.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {extendedPalette.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[color:rgba(70,42,29,0.08)] bg-white/65 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--color-ink-700)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
