import Link from "next/link";
import { Instagram, Mail, MapPin, MessageCircle, Phone, UtensilsCrossed } from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { BrandMark } from "@/components/ui/BrandMark";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pattern-arabian-dark border-t-4 border-gold bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <BrandMark size="md" />
              <div>
                <h2 className="font-display text-2xl leading-none text-white">
                  AL BAIK <span className="text-gold">BY OHAD</span>
                </h2>
                <p className="font-condensed mt-0.5 text-xs font-bold tracking-[0.16em] text-gold uppercase">
                  OHAD Group · Hyderabad
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/75">
              Crispy broasted favourites, aromatic Arabian mandi, signature burgers, wraps, kebabs
              and exciting combos in Moin Bagh, Hyderabad.
            </p>
            <p className="font-display mt-5 text-xl tracking-wide text-gold">
              {restaurant.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-condensed text-sm font-extrabold tracking-[0.16em] text-gold uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>
                <Link href="/" className="transition-colors hover:text-gold">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="transition-colors hover:text-gold">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-gold">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/family-dining" className="transition-colors hover:text-gold">
                  Family Dining
                </Link>
              </li>
              <li>
                <Link href="/offers" className="transition-colors hover:text-gold">
                  Latest Offers
                </Link>
              </li>
              <li>
                <Link href="/visit-us" className="transition-colors hover:text-gold">
                  Visit Us
                </Link>
              </li>
            </ul>
          </div>

          {/* WhatsApp Enquiries Column */}
          <div className="lg:col-span-3">
            <h3 className="font-condensed text-sm font-extrabold tracking-[0.16em] text-gold uppercase">
              Quick Enquiries
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.menuAndPrices())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold"
                >
                  <UtensilsCrossed className="h-3.5 w-3.5 text-gold" />
                  Menu &amp; Prices
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.latestOffers())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold" />
                  Latest Offers
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.placeOrderDirect())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold" />
                  Order on WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.familyDining())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold" />
                  Family Dining Enquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Location Column */}
          <div className="lg:col-span-3">
            <h3 className="font-condensed text-sm font-extrabold tracking-[0.16em] text-gold uppercase">
              Visit &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="font-semibold text-white">{restaurant.location}</p>
                  <p className="mt-0.5 text-xs text-cream/65">
                    Nearby landmark: {restaurant.nearbyLandmark}.
                  </p>
                  <a
                    href={restaurant.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-bold text-gold hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a href={restaurant.telUrl} className="font-semibold text-white hover:text-gold">
                  {restaurant.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={restaurant.emailUrl}
                  className="break-all font-semibold text-white hover:text-gold"
                >
                  {restaurant.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={restaurant.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-gold"
                >
                  {restaurant.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {restaurant.name}.
          </p>
          <p>
            Independent restaurant in {restaurant.locationShort}. Orders confirmed manually via
            WhatsApp.
          </p>
        </div>
      </div>
    </footer>
  );
}
