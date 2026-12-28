import type { Metadata } from "next";
import { restaurant } from "@/config/restaurant";
import { VisitSection } from "@/components/sections/VisitSection";
import { PlatformsSection } from "@/components/sections/PlatformsSection";

export const metadata: Metadata = {
  title: "Visit Us",
  description: `Find ${restaurant.name} in Moin Bagh, Hyderabad. Get Google Maps directions, call ${restaurant.phoneDisplay}, email ${restaurant.email}, or message us on WhatsApp.`,
};

export default function VisitUsPage() {
  return (
    <div className="pt-[74px]">
      <div className="pattern-arabian-dark border-b-4 border-gold bg-crimson-dark py-12 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-condensed text-xs font-extrabold tracking-[0.2em] text-gold uppercase">
            Directions &amp; Contact
          </p>
          <h1 className="font-display mt-2 text-5xl leading-none uppercase sm:text-6xl lg:text-7xl">
            VISIT <span className="text-gold">US</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-cream/85 sm:text-lg">
            {restaurant.location} · Phone &amp; WhatsApp: {restaurant.phoneDisplay}
          </p>
        </div>
      </div>

      <VisitSection />
      <PlatformsSection />
    </div>
  );
}
