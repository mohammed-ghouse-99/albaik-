import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedCategories } from "@/data/menu";

export function CategoryExplorer() {
  const categories = getPublishedCategories();

  return (
    <section className="pattern-arabian-light border-b border-beige-dark bg-cream py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-condensed text-sm font-extrabold tracking-[0.2em] text-crimson uppercase">
              Browse by Craving
            </p>
            <h2 className="font-display mt-1 text-4xl leading-none text-charcoal uppercase sm:text-5xl lg:text-6xl">
              OUR MENU <span className="text-crimson">CATEGORIES</span>
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 font-condensed text-sm font-extrabold tracking-wider text-crimson uppercase hover:underline"
          >
            View Full Digital Menu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="no-scrollbar -mx-4 mt-10 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-4 xl:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/menu?category=${category.id}`}
              className="group relative flex w-[180px] shrink-0 flex-col overflow-hidden border border-beige-dark bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-crimson hover:shadow-lg sm:w-auto"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 640px) 180px, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-108"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent"
                />
                {category.enquiryOnly && (
                  <span className="font-condensed absolute top-2 left-2 bg-gold px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-charcoal uppercase">
                    Enquiry
                  </span>
                )}
              </div>
              <div className="flex flex-1 items-center justify-between gap-2 px-3.5 py-3">
                <span className="font-condensed text-base font-extrabold leading-tight tracking-wide text-charcoal uppercase transition-colors group-hover:text-crimson">
                  {category.name}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-crimson transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
