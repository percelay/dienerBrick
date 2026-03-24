import { Building2, Handshake, Ruler } from "lucide-react";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

const pillars = [
  {
    icon: Building2,
    title: "Design center and showroom",
    detail: "A physical place to compare materials, board combinations, and decisions in real light.",
  },
  {
    icon: Handshake,
    title: "Relationships that endure",
    detail: "Top manufacturer partnerships that have held for decades, not just purchase orders.",
  },
  {
    icon: Ruler,
    title: "Judgment on specification",
    detail: "Deep product knowledge that helps teams match intent, budget, availability, and performance.",
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-28 py-24 lg:py-32">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-8">
        <div className="grid gap-8 xl:grid-cols-[1.04fr_0.96fr]">
          <div className="section-panel px-8 py-10 sm:px-10 sm:py-12">
            <p className="eyebrow text-[color:var(--color-brick-500)]">Legacy</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[color:var(--color-ink-950)] sm:text-5xl">
              Built on relationships, trusted where material decisions matter.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[color:var(--color-ink-600)]">
              Founded in 1925 by L.W. Diener, Diener Brick Company has spent nearly
              a century helping commercial, architectural, and custom residential
              projects select masonry materials with more clarity and less friction.
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[color:var(--color-ink-600)]">
              From the Collingswood design center and showroom, the team supports
              architects, contractors, owners, and developers with expert
              consulting, sample boards, matching, and technical assistance that
              stays useful once the project leaves the conference room.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-[1.65rem] border border-[color:rgba(70,42,29,0.08)] bg-white/55 p-5"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[rgba(158,77,46,0.1)] text-[color:var(--color-brick-600)]">
                    <pillar.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-[color:var(--color-ink-950)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[color:var(--color-ink-600)]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-[1.8rem] border border-[color:rgba(70,42,29,0.08)] bg-[rgba(107,73,53,0.06)] p-6 sm:p-7">
              <p className="eyebrow text-[color:var(--color-brick-500)]">
                Why this matters
              </p>
              <p className="mt-4 max-w-2xl font-serif text-2xl leading-snug text-[color:var(--color-ink-900)]">
                Clients are not just buying brick. They are buying confidence in the
                palette, the match, the schedule, and the support behind the wall.
              </p>
            </div>
          </div>

          <div className="grid gap-6">
            <PhotoPlaceholder
              eyebrow="Photo position 01"
              title="Craftsmanship and bond detail"
              brief="Required photo: a portrait-oriented close-up of a mason at work or a richly lit brick bond detail with depth, shadow, and tactile texture."
              imageSrc="/branch2/brickmason.jpg"
              imageAlt="Brick mason working on a detailed masonry installation"
              className="min-h-[34rem]"
            />
            <PhotoPlaceholder
              tone="light"
              eyebrow="Photo position 02"
              title="Design center and showroom"
              brief="Required photo: the interior of the showroom with material boards, tables, brick pulls, and a polished client presentation setup."
              className="min-h-[18rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
