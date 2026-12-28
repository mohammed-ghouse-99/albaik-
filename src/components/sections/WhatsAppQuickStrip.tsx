import Link from "next/link";
import { MapPin, MessageCircle, Sparkles, Users, UtensilsCrossed } from "lucide-react";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

const quickActions = [
  {
    number: "01",
    title: "Menu & Prices",
    subtitle: "Ask on WhatsApp",
    href: buildWhatsAppUrl(whatsappMessages.menuAndPrices()),
    external: true,
    icon: UtensilsCrossed,
  },
  {
    number: "02",
    title: "Latest Offers",
    subtitle: "Current deals & combos",
    href: buildWhatsAppUrl(whatsappMessages.latestOffers()),
    external: true,
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Place an Order",
    subtitle: "Browse menu & cart",
    href: "/#menu",
    external: false,
    icon: MessageCircle,
  },
  {
    number: "04",
    title: "Restaurant Location",
    subtitle: "Moin Bagh directions",
    href: buildWhatsAppUrl(whatsappMessages.location()),
    external: true,
    icon: MapPin,
  },
  {
    number: "05",
    title: "Family Dining",
    subtitle: "Group enquiry",
    href: buildWhatsAppUrl(whatsappMessages.familyDining()),
    external: true,
    icon: Users,
  },
];

export function WhatsAppQuickStrip() {
  return (
    <section
      aria-label="WhatsApp quick actions"
      className="border-b border-beige-dark bg-crimson text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
          {quickActions.map((action) => {
            const Icon = action.icon;
            const inner = (
              <div className="group flex items-center gap-3.5 px-3 py-4 transition-colors hover:bg-deep-red/70 sm:px-4 lg:py-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-deep-red text-gold transition-transform group-hover:scale-105">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-condensed text-[11px] font-bold tracking-[0.14em] text-gold uppercase">
                    Option {action.number}
                  </p>
                  <p className="font-condensed truncate text-base font-extrabold tracking-wide text-white uppercase">
                    {action.title}
                  </p>
                  <p className="truncate text-[11px] text-cream/80">{action.subtitle}</p>
                </div>
              </div>
            );

            if (action.external) {
              return (
                <a
                  key={action.number}
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link key={action.number} href={action.href} className="block">
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
