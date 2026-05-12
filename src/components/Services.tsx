import {
  Lightbulb,
  Wrench,
  LayoutPanelTop,
  Layers,
  GraduationCap,
} from "lucide-react";

const services = [
  {
    icon: Lightbulb,
    title: "Expert Consulting",
    description:
      "Our highly skilled staff provides creative and technical solutions throughout every phase of production, from bidding to installation, whether on-site or in-office.",
  },
  {
    icon: Wrench,
    title: "Technical Assistance",
    description:
      "We support your project by consulting with manufacturers, visiting jobsites, and recruiting additional engineers to resolve any technical challenges.",
  },
  {
    icon: LayoutPanelTop,
    title: "Material Samples & Panel Boards",
    description:
      "We craft custom panel boards with your selections to help clients accurately visualize material combinations and colors in full scale.",
  },
  {
    icon: Layers,
    title: "Materials Matching",
    description:
      "Leveraging over 75 years of market knowledge and an extensive project database, we expert match existing materials and prior specifications.",
  },
  {
    icon: GraduationCap,
    title: "Continued Education",
    description:
      "We facilitate proactive education forums, plant tours, and AIA-coordinated training events to keep you informed and provide Continued Learning Credits.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-stone-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brick-500">
            What We Do
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-stone-900 sm:text-4xl">
            Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-stone-500">
            From concept to completion, our team provides comprehensive masonry
            expertise for every stage of your project.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-xl border border-border bg-white p-8 transition-all hover:border-brick-200 hover:shadow-lg hover:shadow-brick-100/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brick-50 text-brick-600 transition-colors group-hover:bg-brick-100">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-stone-900">
                {service.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-stone-500">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
