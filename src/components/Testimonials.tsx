import { Quote } from "lucide-react";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

export default function Testimonials() {
  return (
    <section id="gallery" className="scroll-mt-28 py-24 lg:py-32">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-8">
        <div className="grid gap-8 xl:grid-cols-[1.12fr_0.88fr] xl:items-start">
          <div>
            <p className="eyebrow text-[color:var(--color-brick-500)]">
              Selected Work
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[color:var(--color-ink-950)] sm:text-5xl">
              Leave room for photography that proves the material.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[color:var(--color-ink-600)]">
              The page is intentionally structured around strong architectural
              imagery. Each position below is a built-in place for final photography
              without changing the layout once the right images are ready.
            </p>
          </div>

          <div className="dark-panel px-8 py-8 sm:px-10 sm:py-10">
            <Quote className="h-10 w-10 text-[rgba(223,195,155,0.7)]" />
            <blockquote className="mt-6">
              <p className="font-serif text-2xl leading-snug text-white sm:text-[1.95rem]">
                &quot;Diener Brick delivers what they promise, on time, and with the
                kind of product knowledge that makes every decision easier.&quot;
              </p>
              <footer className="mt-8 text-sm uppercase tracking-[0.18em] text-[color:var(--color-sand-300)]">
                Tim Woodworth - President, Morgan Group
              </footer>
            </blockquote>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <PhotoPlaceholder
              eyebrow="Photo position 05"
              title="Institutional facade in clean light"
              brief="Required photo: a wide exterior of a civic, campus, or institutional building showing strong brick massing and architectural rhythm."
              imageSrc="/branch2/brick facade clean light.jpg"
              imageAlt="Brick facade photographed in clean natural light"
              className="min-h-[28rem]"
            />
          </div>
          <div className="lg:col-span-5">
            <PhotoPlaceholder
              tone="light"
              eyebrow="Photo position 06"
              title="Residential entry detail"
              brief="Required photo: a close, design-forward shot of a premium residential entry, arch, or wall detail with rich handmade texture."
              className="min-h-[28rem]"
            />
          </div>
          <div className="lg:col-span-5">
            <PhotoPlaceholder
              tone="dark"
              eyebrow="Photo position 07"
              title="Mixed-use contemporary composition"
              brief="Required photo: a tighter urban composition where brick meets metal, glass, or cast stone with crisp lines and strong contrast."
              className="min-h-[18rem]"
            />
          </div>
          <div className="lg:col-span-7">
            <PhotoPlaceholder
              tone="light"
              eyebrow="Photo position 08"
              title="Showroom consultation moment"
              brief="Required photo: a candid consultation scene with hands on samples, palette boards on table, and visible brick texture in frame."
              className="min-h-[18rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
