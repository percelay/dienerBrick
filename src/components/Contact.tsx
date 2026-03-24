import { ArrowUpRight, MapPin, Phone, Printer } from "lucide-react";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

const contactCards = [
  {
    icon: MapPin,
    title: "Design Center and Showroom",
    detail: "W Cuthbert Blvd. & Park Ave.\nCollingswood, New Jersey 08108",
  },
  {
    icon: Phone,
    title: "New Jersey and Philadelphia",
    detail: "NJ: 856.858.2000 | 732.297.8600\nPHL: 215.922.3029 | 215.922.3545",
  },
  {
    icon: Printer,
    title: "Fax",
    detail: "856.858.6969",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 py-24 lg:py-32">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-8">
        <div className="grid gap-8 xl:grid-cols-[1.02fr_0.98fr]">
          <div className="dark-panel px-8 py-10 sm:px-10 sm:py-12 lg:px-12">
            <p className="eyebrow text-[color:var(--color-brass-300)]">Contact</p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Visit the design center. Call the people who know the material.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[color:var(--color-sand-200)]">
              The showroom is the best starting point for material selection,
              sample boards, matching existing masonry, and technical guidance.
              This is where palette decisions become real.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="tel:8568582000"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-950)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Call New Jersey
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="http://www.beldenbrick.com/brick-dimensions-guide.asp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/[0.08]"
              >
                Brick Dimensions Guide
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {contactCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-[1.7rem] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[color:var(--color-sand-100)]">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 whitespace-pre-line text-sm leading-6 text-[color:var(--color-sand-200)]">
                    {card.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <PhotoPlaceholder
              tone="light"
              eyebrow="Photo position 09"
              title="Showroom exterior or arrival view"
              brief="Required photo: exterior of the Collingswood design center or a welcoming arrival shot with signage and masonry clearly in view."
              className="min-h-[22rem]"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="section-panel px-6 py-6">
                <p className="eyebrow text-[color:var(--color-brick-500)]">
                  Regional Coverage
                </p>
                <p className="mt-4 text-lg leading-8 text-[color:var(--color-ink-700)]">
                  Serving architects, contractors, owners, and developers across
                  Pennsylvania, New Jersey, and Delaware.
                </p>
              </div>

              <div className="section-panel px-6 py-6">
                <p className="eyebrow text-[color:var(--color-brick-500)]">
                  Best First Calls
                </p>
                <p className="mt-4 text-lg leading-8 text-[color:var(--color-ink-700)]">
                  Material selection, matching, panel boards, technical questions,
                  and support once installation details start to matter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
