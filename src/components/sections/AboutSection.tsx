import { MapPin, MessageCircle } from "lucide-react";
import { restaurant, restaurantOfferings } from "@/config/restaurant";
import { BrandMark } from "@/components/ui/BrandMark";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

export function AboutSection() {
  return (
    <section id="about" className="pattern-arabian-light bg-cream py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative mx-auto flex max-w-sm flex-col items-center border-2 border-beige-dark bg-white p-8 text-center shadow-lg">
            <div className="pointer-events-none absolute inset-2 border border-gold/40" />
            <BrandMark size="hero" className="border-4 shadow-xl" />
            <h3 className="font-display mt-6 text-2xl tracking-wide text-crimson uppercase">
              {restaurant.shortName}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-bold tracking-wider text-charcoal/70 uppercase">
              <MapPin className="h-3.5 w-3.5 text-crimson" />
              {restaurant.locationShort}
            </p>
            <p className="font-condensed mt-4 border-t border-beige-dark pt-4 text-sm font-extrabold tracking-[0.16em] text-deep-red uppercase">
              {restaurant.tagline}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="font-condensed text-sm font-extrabold tracking-[0.2em] text-crimson uppercase">
            About the Restaurant
          </p>
          <h2 className="font-display mt-2 text-5xl leading-[0.95] text-charcoal uppercase sm:text-6xl">
            BOLD FLAVOURS. <span className="text-crimson">ARABIAN SOUL.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal/85 sm:text-lg">
            Welcome to {restaurant.name}, where crispy favourites meet the rich flavours of Arabian
            cuisine. From delicious broasted chicken and signature burgers to aromatic mandi, kebabs
            and exciting combos, our menu brings together something for every craving.
          </p>
          <p className="mt-4 text-base leading-relaxed text-charcoal/80 sm:text-lg">
            Located in Moin Bagh, Hyderabad, we welcome you to explore our menu, enjoy a meal with
            your family and friends, or connect with our team to place an order.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {restaurantOfferings.map((item) => (
              <span
                key={item}
                className="border border-beige-dark bg-white px-3 py-1.5 font-condensed text-xs font-extrabold tracking-wider text-charcoal uppercase"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <a
              href={buildWhatsAppUrl(whatsappMessages.welcome())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-crimson px-6 py-3.5 font-condensed text-base font-extrabold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-deep-red"
            >
              <MessageCircle className="h-5 w-5 text-gold" />
              Connect on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
