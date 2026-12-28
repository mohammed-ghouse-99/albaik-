import { Instagram, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { BrandMark } from "@/components/ui/BrandMark";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

export function VisitSection() {
  return (
    <section id="visit-us" className="pattern-arabian-light bg-cream py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden border-2 border-beige-dark bg-white shadow-xl lg:grid-cols-12">
          {/* Details */}
          <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
            <p className="font-condensed text-sm font-extrabold tracking-[0.2em] text-crimson uppercase">
              Visit Our Kitchen
            </p>
            <h2 className="font-display mt-2 text-5xl leading-[0.95] text-charcoal uppercase sm:text-6xl">
              FIND US IN <span className="text-crimson">MOIN BAGH.</span>
            </h2>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-crimson text-gold">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-condensed text-sm font-extrabold tracking-wider text-charcoal/60 uppercase">
                    Primary Location
                  </h3>
                  <p className="text-lg font-bold text-charcoal">{restaurant.name}</p>
                  <p className="text-base text-charcoal/85">{restaurant.location}</p>
                  <p className="mt-1 text-sm text-charcoal/65">
                    Nearby landmark: {restaurant.nearbyLandmark}.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-charcoal text-gold">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-condensed text-sm font-extrabold tracking-wider text-charcoal/60 uppercase">
                    Phone &amp; WhatsApp
                  </h3>
                  <a
                    href={restaurant.telUrl}
                    className="font-display text-2xl tracking-wider text-charcoal hover:text-crimson"
                  >
                    {restaurant.phoneDisplay}
                  </a>
                  {restaurant.openingHours && (
                    <p className="mt-1 text-sm text-charcoal/70">{restaurant.openingHours}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-deep-red text-gold">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-condensed text-sm font-extrabold tracking-wider text-charcoal/60 uppercase">
                    Email
                  </h3>
                  <a
                    href={restaurant.emailUrl}
                    className="break-all text-lg font-bold text-charcoal hover:text-crimson"
                  >
                    {restaurant.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              <a
                href={restaurant.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-crimson px-5 py-3.5 font-condensed text-base font-extrabold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-deep-red"
              >
                <Navigation className="h-4 w-4 text-gold" />
                Get Directions
              </a>
              <a
                href={restaurant.telUrl}
                className="flex items-center justify-center gap-2 bg-charcoal px-5 py-3.5 font-condensed text-base font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-charcoal-soft"
              >
                <Phone className="h-4 w-4 text-gold" />
                Call Restaurant
              </a>
              <a
                href={buildWhatsAppUrl(whatsappMessages.location())}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-whatsapp px-5 py-3.5 font-condensed text-base font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-whatsapp-hover"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Us
              </a>
              <a
                href={restaurant.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border-2 border-charcoal px-5 py-3 font-condensed text-base font-extrabold tracking-wider text-charcoal uppercase transition-colors hover:border-crimson hover:text-crimson"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
            </div>
          </div>

          {/* Editorial Location Panel (no fabricated map pin or coordinates) */}
          <div className="pattern-arabian-dark relative flex flex-col items-center justify-center bg-crimson-dark p-10 text-center text-white lg:col-span-5">
            <div className="pointer-events-none absolute inset-4 border border-gold/30" />
            <BrandMark size="lg" className="border-[3px] shadow-xl" />
            <p className="font-condensed mt-6 text-xs font-extrabold tracking-[0.22em] text-gold uppercase">
              Google Maps Navigation
            </p>
            <h3 className="font-display mt-2 text-4xl leading-none text-white uppercase">
              MOIN BAGH
            </h3>
            <p className="mt-2 text-sm text-cream/80">
              Hyderabad, Telangana 500023
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-cream/70">
              Tap below to open our verified restaurant location directly in Google Maps for live
              turn-by-turn directions.
            </p>
            <a
              href={restaurant.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-gold px-6 py-3.5 font-condensed text-sm font-extrabold tracking-wider text-charcoal uppercase shadow-lg transition-colors hover:bg-gold-hover"
            >
              <Navigation className="h-4 w-4" />
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
