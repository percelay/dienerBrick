import { ArrowRight, ArrowUpRight } from "lucide-react";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

const metrics = [
  { value: "1925", label: "Founded by L.W. Diener" },
  { value: "25+ yrs", label: "Manufacturer relationships that hold" },
  { value: "PA / NJ / DE", label: "Regional reach for architects and builders" },
];

const materialTags = [
  "Face Brick",
  "Handmade Brick",
  "Thin Brick",
  "Cast Stone",
  "Mortar",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-10 sm:pb-24 sm:pt-14 lg:px-8 lg:pb-28">
      <div className="animate-float absolute left-[-6rem] top-24 h-48 w-48 rounded-full bg-[rgba(193,123,83,0.14)] blur-3xl" />
      <div className="absolute right-[-5rem] top-40 h-56 w-56 rounded-full bg-[rgba(223,195,155,0.18)] blur-3xl" />

      <div className="mx-auto max-w-[90rem]">
        <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div className="section-panel animate-rise px-8 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-14">
            <p className="eyebrow text-[color:var(--color-brick-500)]">
              Architectural brick, block, cast stone, and mortar
            </p>
            <h1 className="mt-5 font-serif text-5xl font-semibold leading-[0.94] text-[color:var(--color-ink-950)] sm:text-6xl xl:text-[5.4rem]">
              Brick by brick
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[color:var(--color-ink-600)] sm:text-xl">
              Diener Brick guides architects, contractors, owners, and developers
              toward material palettes that look resolved on the page, read well on
              the building, and arrive with real support behind them.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--color-brick-600)] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--color-primary-foreground)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Explore Collections
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:rgba(70,42,29,0.12)] bg-white/60 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-700)] transition-colors hover:border-[color:var(--color-brick-500)] hover:text-[color:var(--color-brick-600)]"
              >
                Request Technical Guidance
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid gap-4 border-t border-[color:rgba(70,42,29,0.08)] pt-8 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="font-serif text-3xl font-semibold text-[color:var(--color-ink-950)]">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[color:var(--color-ink-600)]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-rise-delayed relative">
            <PhotoPlaceholder
              eyebrow="Hero photography"
              title="Signature architectural facade"
              brief="Required photo: a wide, magazine-caliber exterior of a premium brick building at golden hour. Horizontal composition, clean sky, crisp shadow lines, and no visible clutter."
              imageSrc="/branch2/Dienerbrickhero2.jpg"
              imageAlt="Premium brick exterior in warm clean light"
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="min-h-[28rem] sm:min-h-[36rem] xl:min-h-[44rem]"
            />

            <div className="section-panel absolute -bottom-6 left-6 right-6 px-6 py-5 sm:left-8 sm:right-auto sm:max-w-sm">
              <p className="eyebrow text-[color:var(--color-brick-500)]">
                Material scope
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {materialTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[color:rgba(70,42,29,0.08)] bg-white/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--color-ink-700)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="section-panel mt-10 px-6 py-6 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-3xl text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-ink-700)]">
              Long-standing manufacturer relationships, showroom-backed sample
              reviews, material matching, and technical support from bidding to
              installation.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--color-brick-600)]">
              <span>Custom Panel Boards</span>
              <span>Material Matching</span>
              <span>Field Coordination</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
