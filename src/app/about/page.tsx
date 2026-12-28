import type { Metadata } from "next";
import { restaurant } from "@/config/restaurant";
import { AboutSection } from "@/components/sections/AboutSection";
import { InstagramSection } from "@/components/sections/InstagramSection";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${restaurant.name} in Moin Bagh, Hyderabad — serving crispy broasted chicken, Arabian mandi, signature burgers, wraps, kebabs, seafood, and family dining.`,
};

export default function AboutPage() {
  return (
    <div className="pt-[74px]">
      <div className="pattern-arabian-dark border-b-4 border-gold bg-crimson-dark py-12 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-condensed text-xs font-extrabold tracking-[0.2em] text-gold uppercase">
            {restaurant.name}
          </p>
          <h1 className="font-display mt-2 text-5xl leading-none uppercase sm:text-6xl lg:text-7xl">
            ABOUT <span className="text-gold">US</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-cream/85 sm:text-lg">
            Crispy quick-service favourites and authentic Arabian flavours in Moin Bagh, Hyderabad.
          </p>
        </div>
      </div>

      <AboutSection />
      <InstagramSection />
    </div>
  );
}
