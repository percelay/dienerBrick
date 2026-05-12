import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Link as LinkIcon, Mail, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type Manufacturer = {
  name: string;
  href?: string;
};

type ManufacturerGroup = {
  title: string;
  items: Manufacturer[];
};

const contactLinks = [
  "Ryan Rutherford",
  "Cell: 609-707-2655",
  "Office: 215-922-3545",
  "Office: 856-858-2000",
  "Fax: 856-858-6969",
];

const manufacturerGroups: ManufacturerGroup[] = [
  {
    title: "Face Brick",
    items: [
      { name: "Acme Brick", href: "https://brick.com/" },
      { name: "Belden Brick", href: "http://www.beldenbrick.com/" },
      { name: "Bowerston Shale" },
      { name: "Continental Brick", href: "http://www.continentalbrick.com/" },
      { name: "Glen Gery", href: "https://www.glengery.com/" },
      { name: "Green Leaf Brick", href: "https://www.redtreegroup.com/" },
      { name: "General Shale" },
      { name: "Hebron Brick", href: "http://www.hebronbrick.com/" },
      { name: "Interstate Brick", href: "https://www.interstatebrick.com/" },
      { name: "US Brick" },
      { name: "Canada Brick" },
      { name: "Brampron Brick" },
      { name: "Morin Brick", href: "https://www.morinbrick.com/" },
      { name: "Palmetto Brick", href: "https://palmettobrick.com/" },
      { name: "Ragland Clay", href: "http://www.raglandclay.com/" },
      { name: "Statesville Brick", href: "http://statesvillebrick.com/" },
      { name: "Taylor Clay Brick", href: "http://taylorclaybrick.com/wp/" },
      { name: "Watsontown Brick", href: "https://watsontownbrick.com/" },
    ],
  },
  {
    title: "Thin Brick",
    items: [
      { name: "Acme Brick", href: "https://brick.com/" },
      { name: "Belden Brick", href: "http://www.beldenbrick.com/" },
      { name: "King Klinker" },
      { name: "Continental Brick", href: "http://www.continentalbrick.com/" },
      { name: "Glen Gery", href: "https://www.glengery.com/" },
      { name: "General Shale" },
      { name: "Interstate Brick", href: "https://www.interstatebrick.com/" },
      { name: "Marion Ceramics", href: "http://www.marionceramics.com/" },
      { name: "Summitville" },
      { name: "Palmetto Brick", href: "https://palmettobrick.com/" },
      { name: "Taylor Clay Brick", href: "http://taylorclaybrick.com/wp/" },
      { name: "Watsontown Brick", href: "https://watsontownbrick.com/" },
    ],
  },
  {
    title: "Paving Brick",
    items: [
      { name: "Belden Brick", href: "http://www.beldenbrick.com/" },
      { name: "Glen Gery", href: "https://www.glengery.com/" },
      { name: "Bowerston Shale" },
      { name: "Interstate Brick", href: "https://www.interstatebrick.com/" },
      { name: "Marion Ceramics", href: "http://www.marionceramics.com/" },
      { name: "Morin Brick", href: "https://www.morinbrick.com/" },
      { name: "Taylor Clay Brick", href: "http://taylorclaybrick.com/wp/" },
      { name: "Watsontown Brick", href: "https://watsontownbrick.com/" },
    ],
  },
  {
    title: "Architectural CMU",
    items: [
      { name: "E. Dillon", href: "http://www.edillon.com/" },
      { name: "Nitterhouse", href: "https://www.nitterhousemasonry.com/" },
      { name: "Shouldice", href: "https://shouldice.ca/" },
    ],
  },
  {
    title: "Colored Mortar",
    items: [
      { name: "Quikrete", href: "https://www.argos.co/usa" },
      {
        name: "Heidelberg",
        href: "https://www.lehighhanson.com/products/cement/colored-masonry",
      },
      { name: "Workrite", href: "http://www.workrite-cements.com/" },
    ],
  },
  {
    title: "Veneer Stone",
    items: [
      { name: "Creative Mines", href: "http://creativemines.us/" },
      { name: "Eldorado Stone", href: "http://www.eldoradostone.com/" },
      { name: "Natural Facing" },
      { name: "Nitterhouse", href: "https://www.nitterhousemasonry.com/" },
      { name: "Coronado Stone" },
      { name: "Quarry Cut", href: "http://quarrycut.com/" },
    ],
  },
  {
    title: "Glazed Brick",
    items: [
      { name: "Belden Brick", href: "http://www.beldenbrick.com/" },
      { name: "Glen Gery", href: "https://www.glengery.com/" },
    ],
  },
  {
    title: "Cast Stone",
    items: [
      {
        name: "Rock Cast",
        href: "https://readingrock.com/products/architectural-stone",
      },
    ],
  },
  {
    title: "Speciality Products",
    items: [
      { name: "Komproment" },
      { name: "Fusion Stone", href: "http://fusionstone.ca/en/" },
      {
        name: "Laticrete",
        href: "https://laticrete.com/en/masonry-veneer-installation-system",
      },
      { name: "Thin Tech Panels", href: "http://www.glengery.com/thin-tech" },
      { name: "Brikclad" },
    ],
  },
  {
    title: "Natural Stone",
    items: [
      { name: "Delaware Quarries" },
      { name: "US Stone", href: "http://www.usstoneindustries.com/" },
    ],
  },
];

function ManufacturerLink({ item }: { item: Manufacturer }) {
  const className =
    "group flex min-h-12 items-center justify-between gap-4 border-b border-stone-200 px-1 py-3 text-sm font-semibold text-stone-800 transition-colors last:border-b-0 hover:text-brick-600";

  if (!item.href) {
    return (
      <div className={`${className} text-stone-700 hover:text-stone-700`}>
        <span>{item.name}</span>
      </div>
    );
  }

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <span>{item.name}</span>
      <ExternalLink className="h-4 w-4 shrink-0 text-stone-400 transition-colors group-hover:text-brick-500" />
    </a>
  );
}

export default function ManufacturersPage() {
  const linkCount = manufacturerGroups.reduce(
    (count, group) => count + group.items.filter((item) => item.href).length,
    0,
  );

  return (
    <>
      <Header />
      <main className="bg-stone-50">
        <section className="border-b border-stone-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-20">
            <div className="flex flex-col justify-center">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brick-500">
                Diener Brick Company
              </p>
              <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-stone-900 sm:text-5xl lg:text-6xl">
                Manufacturer List
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">
                A dedicated reference for the brick, block, mortar, stone, and
                specialty product manufacturers used by Diener Brick.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-stone-700">
                <span className="rounded-md border border-stone-200 bg-stone-50 px-4 py-2">
                  {manufacturerGroups.length} product categories
                </span>
                <span className="rounded-md border border-stone-200 bg-stone-50 px-4 py-2">
                  {linkCount} preserved links
                </span>
              </div>
            </div>

            <div className="flex items-center justify-center lg:justify-end">
              <div className="w-full max-w-[680px] border border-stone-200 bg-white p-4 shadow-xl shadow-stone-200/70">
                <Image
                  src="/diener-brick-logo.svg"
                  alt="Diener Brick Company"
                  width={830}
                  height={300}
                  priority
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
          <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
            <aside className="h-fit border border-stone-200 bg-white p-6 shadow-sm">
              <p className="font-serif text-2xl font-bold text-stone-900">
                Sales Contact
              </p>
              <div className="mt-5 space-y-3 text-sm text-stone-600">
                {contactLinks.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <a
                  href="mailto:rrutherford@dienerbrick.com"
                  className="flex items-center gap-2 font-semibold text-brick-600 hover:text-brick-700"
                >
                  <Mail className="h-4 w-4" />
                  rrutherford@dienerbrick.com
                </a>
                <a
                  href="http://www.dienerbrick.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold text-brick-600 hover:text-brick-700"
                >
                  <LinkIcon className="h-4 w-4" />
                  dienerbrick.com
                </a>
              </div>
              <Link
                href="/#contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brick-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-brick-700"
              >
                <Phone className="h-4 w-4" />
                Contact Diener
              </Link>
            </aside>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {manufacturerGroups.map((group) => (
                <article
                  key={group.title}
                  className="border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg hover:shadow-stone-200/80"
                >
                  <div className="flex items-start justify-between gap-4 border-b-4 border-brick-600 pb-4">
                    <h2 className="font-serif text-2xl font-bold text-stone-900">
                      {group.title}
                    </h2>
                    <span className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-bold text-stone-500">
                      {group.items.length}
                    </span>
                  </div>
                  <div className="mt-2">
                    {group.items.map((item) => (
                      <ManufacturerLink
                        key={`${group.title}-${item.name}`}
                        item={item}
                      />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
