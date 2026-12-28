import Image from "next/image";
import { MapPin, MessageCircle } from "lucide-react";
import { restaurant, restaurantOfferings } from "@/config/restaurant";
import { BrandMark } from "@/components/ui/BrandMark";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

export function AboutSection() {
  return (
    <section id="about" className="pattern-arabian-light bg-cream py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md overflow-hidden border-2 border-beige-dark bg-white shadow-xl">
            {/* Real OHAD Restaurant Group Plaque */}
            <div className="border-b border-beige-dark bg-[#e8d5b8]/35 p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="relative h-24 w-36 overflow-hidden border-2 border-gold bg-[#d8c49a] shadow-md">
                  <Image
                    src={restaurant.ohadLogoPath}
                    alt="OHAD Restaurant Group official logo"
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </div>
                <BrandMark size="lg" className="border-[3px] shadow-md" />
              </div>
              <div className="mt-5 text-left">
                <p className="font-condensed inline-block bg-gold px-2.5 py-0.5 text-[11px] font-extrabold tracking-[0.18em] text-charcoal uppercase">
                  Parent Hospitality Group
                </p>
                <h3 className="font-display mt-2 text-2xl tracking-wide text-crimson uppercase">
                  {restaurant.name}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-bold tracking-wider text-charcoal/70 uppercase">
                  <MapPin className="h-3.5 w-3.5 text-crimson" />
                  {restaurant.locationShort}
                </p>
              </div>
            </div>

            {/* Real Dining Hall Photo */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
              <Image
                src={restaurant.diningHallImage}
                alt="Inside the OHAD Restaurant Group dining hall in Moin Bagh, Hyderabad"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 to-transparent px-4 py-3 text-white">
                <p className="font-condensed text-xs font-extrabold tracking-[0.16em] text-gold uppercase">
                  Inside Our Moin Bagh Dining Hall
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="font-condensed text-sm font-extrabold tracking-[0.2em] text-crimson uppercase">
            OHAD Group Hospitality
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
