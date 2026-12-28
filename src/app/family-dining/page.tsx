import type { Metadata } from "next";
import { restaurant } from "@/config/restaurant";
import { FamilyDiningSection } from "@/components/sections/FamilyDiningSection";
import { VisitSection } from "@/components/sections/VisitSection";

export const metadata: Metadata = {
  title: "Family Dining",
  description: `Bring your family and friends together over Arabian mandi, crispy broasted chicken, kebabs and combos at ${restaurant.name} in Moin Bagh, Hyderabad.`,
};

export default function FamilyDiningPage() {
  return (
    <div className="pt-[74px]">
      <div className="pattern-arabian-dark border-b-4 border-gold bg-crimson-dark py-12 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-condensed text-xs font-extrabold tracking-[0.2em] text-gold uppercase">
            {restaurant.locationShort} · Group &amp; Family Meals
          </p>
          <h1 className="font-display mt-2 text-5xl leading-none uppercase sm:text-6xl lg:text-7xl">
            FAMILY <span className="text-gold">DINING</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-cream/85 sm:text-lg">
            Sharing platters of Arabian mandi, crispy chicken, kebabs and exciting combos made for
            togetherness.
          </p>
        </div>
      </div>

      <FamilyDiningSection />
      <VisitSection />
    </div>
  );
}
