import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedMenuItems } from "@/data/menu";
import { MenuItemCard } from "@/components/menu/MenuItemCard";

export function FeaturedDishesSection() {
  const featuredItems = getPublishedMenuItems()
    .filter((item) => item.featured)
    .slice(0, 6);

  return (
    <section className="bg-beige/70 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-condensed text-sm font-extrabold tracking-[0.2em] text-crimson uppercase">
              House Favourites
            </p>
            <h2 className="font-display mt-1 text-4xl leading-none text-charcoal uppercase sm:text-5xl lg:text-6xl">
              FEATURED <span className="text-crimson">DISHES</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-charcoal/75 sm:text-base">
              Add our most-ordered burgers, wraps, loaded fries, and Arabian chicken mandi straight
              to your WhatsApp cart, or explore the full digital menu.
            </p>
          </div>
          <Link
            href="/menu"
            className="inline-flex shrink-0 items-center gap-2 bg-crimson px-6 py-3.5 font-condensed text-sm font-extrabold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-deep-red"
          >
            Explore Full Menu
            <ArrowRight className="h-4 w-4 text-gold" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
