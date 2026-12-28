import { MessageCircle, Sparkles } from "lucide-react";
import { getActiveOffers } from "@/data/offers";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

export function OffersSection() {
  const activeOffers = getActiveOffers();

  return (
    <section
      id="offers"
      className="pattern-arabian-dark border-y-4 border-gold bg-deep-red py-16 text-white lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-gold px-3.5 py-1 font-condensed text-xs font-extrabold tracking-[0.16em] text-charcoal uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Latest Offers &amp; Combos
            </span>
            <h2 className="font-display mt-4 text-5xl leading-[0.95] text-white uppercase sm:text-6xl">
              GOOD FOOD. <span className="text-gold">GREAT DEALS.</span>
            </h2>

            {activeOffers.length === 0 ? (
              <p className="mt-4 text-base leading-relaxed text-cream/90 sm:text-lg">
                Discover our latest offers and exciting food combos. Contact our team on WhatsApp
                for current deals.
              </p>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {activeOffers.map((offer) => (
                  <article
                    key={offer.id}
                    className="border border-gold/40 bg-charcoal/40 p-5 backdrop-blur-xs"
                  >
                    <h3 className="font-display text-2xl text-gold">{offer.title}</h3>
                    <p className="mt-1 text-sm text-cream/90">{offer.subtitle}</p>
                    {offer.details && (
                      <p className="mt-2 text-xs text-cream/75">{offer.details}</p>
                    )}
                    <a
                      href={buildWhatsAppUrl(offer.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 font-condensed text-sm font-extrabold tracking-wider text-gold uppercase hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {offer.ctaLabel}
                    </a>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="shrink-0">
            <a
              href={buildWhatsAppUrl(whatsappMessages.latestOffers())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-gold px-7 py-4 font-condensed text-base font-extrabold tracking-wider text-charcoal uppercase shadow-xl transition-transform hover:-translate-y-0.5 hover:bg-gold-hover"
            >
              <MessageCircle className="h-5 w-5" />
              Ask About Latest Offers
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
