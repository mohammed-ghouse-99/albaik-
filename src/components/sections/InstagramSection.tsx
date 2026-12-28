import Image from "next/image";
import { Instagram } from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { MENU_IMAGES } from "@/data/menu";

const galleryPhotos = [
  {
    src: MENU_IMAGES.broastedChicken,
    alt: "Crispy golden broasted chicken platter",
  },
  {
    src: MENU_IMAGES.chickenMandi,
    alt: "Fragrant Arabian chicken mandi platter",
  },
  {
    src: MENU_IMAGES.signatureBurger,
    alt: "Stacked signature crispy chicken burgers",
  },
  {
    src: MENU_IMAGES.chickenPizza,
    alt: "Freshly baked chicken tikka pizza",
  },
  {
    src: MENU_IMAGES.kababPlatter,
    alt: "Charcoal-grilled tikka and seekh kabab platter",
  },
  {
    src: MENU_IMAGES.seafoodStarters,
    alt: "Golden broasted fish and prawns starter platter",
  },
];

export function InstagramSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-condensed inline-flex items-center gap-2 text-sm font-extrabold tracking-[0.2em] text-crimson uppercase">
              <Instagram className="h-4 w-4" />
              {restaurant.instagramHandle}
            </p>
            <h2 className="font-display mt-1 text-5xl leading-none text-charcoal uppercase sm:text-6xl">
              FOLLOW THE <span className="text-crimson">FLAVOUR.</span>
            </h2>
            <p className="mt-3 max-w-xl text-base text-charcoal/75">
              Stay connected with {restaurant.shortName} for delicious food updates, exciting combos
              and exclusive offers.
            </p>
          </div>

          <a
            href={restaurant.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 bg-crimson px-6 py-3.5 font-condensed text-base font-extrabold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-deep-red"
          >
            <Instagram className="h-5 w-5 text-gold" />
            Follow Us on Instagram
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {galleryPhotos.map((photo) => (
            <a
              key={photo.src}
              href={restaurant.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${restaurant.instagramHandle} on Instagram: ${photo.alt}`}
              className="group relative aspect-square overflow-hidden bg-charcoal"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/45">
                <Instagram className="h-7 w-7 text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
