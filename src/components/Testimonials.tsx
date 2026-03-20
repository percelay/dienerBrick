import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-stone-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brick-400">
            Testimonials
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl">
            What Our Clients Say
          </h2>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <div className="relative rounded-2xl bg-stone-700/50 p-10 lg:p-14">
            <Quote className="absolute top-6 left-6 h-10 w-10 text-brick-500/30" />
            <blockquote className="relative z-10">
              <p className="text-lg leading-relaxed text-stone-200 lg:text-xl lg:leading-relaxed">
                &ldquo;Diener Brick is a top notch brick company that I trust to
                deliever what they say on time and with excellent results. They
                really know their stuff and answered all my questions immediately.
                If I had to recommend anyone it would definately be
                Diener!&rdquo;
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-stone-600" />
                <div className="text-right">
                  <p className="font-semibold text-white">Tim Woodworth</p>
                  <p className="text-sm text-stone-400">
                    President, Morgan Group
                  </p>
                </div>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
