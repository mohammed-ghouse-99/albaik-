import Link from "next/link";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { restaurant } from "@/config/restaurant";

export default function NotFound() {
  return (
    <section className="pattern-arabian-light flex min-h-[75vh] items-center justify-center bg-cream px-4 pt-28 pb-20">
      <div className="max-w-lg border-2 border-beige-dark bg-white p-8 text-center shadow-xl sm:p-12">
        <div className="flex justify-center">
          <BrandMark size="lg" />
        </div>
        <p className="font-condensed mt-6 text-sm font-extrabold tracking-[0.2em] text-crimson uppercase">
          Page Not Found · 404
        </p>
        <h1 className="font-display mt-2 text-5xl leading-none text-charcoal uppercase sm:text-6xl">
          WRONG TURN.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
          The page you are looking for doesn&apos;t exist on {restaurant.name}. Explore our full
          menu or head back to the homepage.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 border-2 border-charcoal px-6 py-3 font-condensed text-sm font-extrabold tracking-wider text-charcoal uppercase transition-colors hover:border-crimson hover:text-crimson"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/menu"
            className="inline-flex items-center justify-center gap-2 bg-crimson px-6 py-3 font-condensed text-sm font-extrabold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-deep-red"
          >
            <UtensilsCrossed className="h-4 w-4 text-gold" />
            Explore Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
