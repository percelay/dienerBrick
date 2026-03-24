import {
  GraduationCap,
  Layers,
  LayoutPanelTop,
  Lightbulb,
  Wrench,
} from "lucide-react";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

const services = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Expert Consulting",
    description:
      "Creative and technical direction from bidding through installation, delivered on-site or in-office by people who know the products and where they succeed.",
  },
  {
    number: "02",
    icon: Wrench,
    title: "Technical Assistance",
    description:
      "Support that reaches past product literature, including manufacturer coordination, jobsite visits, and engineering input when field conditions get complicated.",
  },
  {
    number: "03",
    icon: LayoutPanelTop,
    title: "Material Samples and Panel Boards",
    description:
      "Custom sample presentations that let clients judge combinations, tones, and mortar relationships in a way screens alone never can.",
  },
  {
    number: "04",
    icon: Layers,
    title: "Materials Matching",
    description:
      "A long view of the market and an extensive project memory make it easier to match existing masonry and respect prior specifications.",
  },
  {
    number: "05",
    icon: GraduationCap,
    title: "Continued Education",
    description:
      "Plant tours, proactive forums, and AIA-coordinated learning that keep teams current while strengthening the quality of future decisions.",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-28 py-24 lg:py-32">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-8">
        <div className="dark-panel px-8 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <div className="grid gap-10 xl:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow text-[color:var(--color-brass-300)]">
                Capabilities
              </p>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
                Where projects get sharper, earlier.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[color:var(--color-sand-200)]">
                Diener sits between aesthetic intent, budget reality, and field
                conditions. The work is as much about filtering decisions as it is
                about supplying product.
              </p>

              <PhotoPlaceholder
                tone="dark"
                eyebrow="Photo position 03"
                title="Sample boards and material review"
                brief="Required photo: architects or clients reviewing sample boards, brick pulls, and mortar colors in warm natural light."
                imageSrc="/branch2/brickboard.jpg"
                imageAlt="Brick sample board and material review display"
                className="mt-8 min-h-[18rem]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className={[
                    "rounded-[1.85rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-transform duration-500 hover:-translate-y-1 hover:bg-white/[0.08]",
                    index === services.length - 1 ? "sm:col-span-2" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-[color:var(--color-brass-300)]">
                      {service.number}
                    </span>
                    <service.icon className="h-5 w-5 text-[color:var(--color-sand-200)]" />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[color:var(--color-sand-200)]">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
