import { ExternalLink, MessageCircle } from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

export function PlatformsSection() {
  const platforms = [
    {
      name: "Swiggy",
      url: restaurant.swiggyUrl,
      accent: "bg-[#FC8019] text-white",
      message: whatsappMessages.platformEnquiry("Swiggy"),
    },
    {
      name: "Zomato",
      url: restaurant.zomatoUrl,
      accent: "bg-[#E23744] text-white",
      message: whatsappMessages.platformEnquiry("Zomato"),
    },
  ];

  return (
    <section className="border-y border-beige-dark bg-white py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-condensed text-xs font-extrabold tracking-[0.2em] text-crimson uppercase">
            Online Ordering Platforms
          </p>
          <h2 className="font-display mt-1 text-3xl text-charcoal uppercase sm:text-4xl">
            ALSO ON SWIGGY &amp; ZOMATO
          </h2>
          <p className="mt-1 text-sm text-charcoal/70">
            Official listing links will be added here once verified. You can also ask our team on
            WhatsApp for direct links.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {platforms.map((platform) =>
            platform.url ? (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-3 font-condensed text-sm font-extrabold tracking-wider uppercase shadow-sm transition-opacity hover:opacity-90 ${platform.accent}`}
              >
                Order on {platform.name}
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <a
                key={platform.name}
                href={buildWhatsAppUrl(platform.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border-2 border-beige-dark bg-cream px-5 py-3 font-condensed text-sm font-extrabold tracking-wider text-charcoal uppercase transition-colors hover:border-crimson hover:text-crimson"
              >
                <span className={`inline-block h-2.5 w-2.5 rounded-full ${platform.accent}`} />
                {platform.name} Link Enquiry
                <MessageCircle className="h-4 w-4 text-whatsapp" />
              </a>
            )
          )}
        </div>
      </div>
    </section>
  );
}
