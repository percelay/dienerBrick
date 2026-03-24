import { Building2, Layers, ShieldCheck, Truck } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Define the architectural intent",
    description:
      "The conversation starts with context: building type, character, performance needs, and what the wall should communicate once it is built.",
    icon: Building2,
  },
  {
    number: "02",
    title: "Assemble the material palette",
    description:
      "Brick, block, cast stone, and mortar are selected as a coherent system, with samples and panel boards that make decisions easier for teams and clients.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Coordinate matching and delivery",
    description:
      "Long-standing manufacturer relationships support scheduling, special requests, and exacting matches when existing masonry or prior specs need to be respected.",
    icon: Truck,
  },
  {
    number: "04",
    title: "Support the jobsite",
    description:
      "Technical issues do not stay theoretical for long. Diener helps resolve installation questions with manufacturer coordination and practical field support.",
    icon: ShieldCheck,
  },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-28 py-24 lg:py-32">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-8">
        <div className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr]">
          <div className="section-panel px-8 py-10 sm:px-10 sm:py-12">
            <p className="eyebrow text-[color:var(--color-brick-500)]">
              Project Flow
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[color:var(--color-ink-950)] sm:text-5xl">
              From specification to site support.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[color:var(--color-ink-600)]">
              The value is not only in supply. It is in reducing uncertainty before
              the wall goes up and staying useful when the project becomes real.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {steps.map((step) => (
              <article
                key={step.number}
                className="section-panel flex h-full flex-col px-6 py-7 transition-transform duration-500 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-[color:var(--color-brick-500)]">
                    {step.number}
                  </span>
                  <step.icon className="h-5 w-5 text-[color:var(--color-brick-500)]" />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-semibold text-[color:var(--color-ink-950)]">
                  {step.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-[color:var(--color-ink-600)]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
