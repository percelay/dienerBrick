import { MapPin, Phone, Printer } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-stone-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brick-500">
            Get In Touch
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-stone-900 sm:text-4xl">
            Contact Us
          </h2>
        </div>

        <div className="mx-auto mt-16 max-w-4xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Location */}
            <div className="rounded-xl border border-border bg-white p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-brick-50 text-brick-600">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-semibold text-stone-900">
                Design Center and Showroom
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-500">
                W Cuthbert Blvd. &amp; Park Ave.
                <br />
                Collingswood, New Jersey 08108
              </p>
            </div>

            {/* Phone Numbers */}
            <div className="rounded-xl border border-border bg-white p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-brick-50 text-brick-600">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-semibold text-stone-900">Phone</h3>
              <div className="mt-2 space-y-1 text-sm text-stone-500">
                <p>
                  <span className="font-medium text-stone-700">New Jersey:</span>{" "}
                  856.858.2000 | 732.297.8600
                </p>
                <p>
                  <span className="font-medium text-stone-700">Philadelphia:</span>{" "}
                  215.922.3029 | 215.922.3545
                </p>
              </div>
            </div>

            {/* Fax */}
            <div className="rounded-xl border border-border bg-white p-8 text-center sm:col-span-2 lg:col-span-1">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-brick-50 text-brick-600">
                <Printer className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-semibold text-stone-900">Fax</h3>
              <p className="mt-2 text-sm text-stone-500">856.858.6969</p>
            </div>
          </div>

          {/* Dimensions Guide Link */}
          <div className="mt-10 text-center">
            <a
              href="http://www.beldenbrick.com/brick-dimensions-guide.asp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-brick-600 transition-colors hover:text-brick-700"
            >
              View Brick Dimensions Guide &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
