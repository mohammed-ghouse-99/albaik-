import type { Metadata } from "next";
import { restaurant } from "@/config/restaurant";
import { OffersSection } from "@/components/sections/OffersSection";
import { WhatsAppQuickStrip } from "@/components/sections/WhatsAppQuickStrip";

export const metadata: Metadata = {
  title: "Latest Offers",
  description: `Discover verified deals and exciting food combos at ${restaurant.name} in Moin Bagh, Hyderabad. Enquire on WhatsApp for current offers.`,
};

export default function OffersPage() {
  return (
    <div className="pt-[74px]">
      <div className="pattern-arabian-dark border-b-4 border-gold bg-crimson-dark py-12 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-condensed text-xs font-extrabold tracking-[0.2em] text-gold uppercase">
            {restaurant.shortName} · Deals &amp; Combos
          </p>
          <h1 className="font-display mt-2 text-5xl leading-none uppercase sm:text-6xl lg:text-7xl">
            LATEST <span className="text-gold">OFFERS</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-cream/85 sm:text-lg">
            Ask our team on WhatsApp for today&apos;s verified combos and family meal deals.
          </p>
        </div>
      </div>

      <OffersSection />
      <WhatsAppQuickStrip />
    </div>
  );
}
