"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  MapPin,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  const actions = [
    {
      label: "1. Menu & Prices",
      href: buildWhatsAppUrl(whatsappMessages.menuAndPrices()),
      icon: UtensilsCrossed,
    },
    {
      label: "2. Latest Offers",
      href: buildWhatsAppUrl(whatsappMessages.latestOffers()),
      icon: Sparkles,
    },
    {
      label: "3. Place an Order",
      href: buildWhatsAppUrl(whatsappMessages.placeOrderDirect()),
      icon: ShoppingBag,
    },
    {
      label: "4. Restaurant Location",
      href: buildWhatsAppUrl(whatsappMessages.location()),
      icon: MapPin,
    },
    {
      label: "5. Family Dining Enquiries",
      href: buildWhatsAppUrl(whatsappMessages.familyDining()),
      icon: Users,
    },
  ];

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="mb-3 w-72 overflow-hidden border border-gold/40 bg-charcoal text-cream shadow-2xl"
          >
            <div className="flex items-start justify-between bg-crimson px-4 py-3">
              <div>
                <p className="font-display text-base tracking-wide text-white">
                  {restaurant.shortName}
                </p>
                <p className="text-[11px] text-cream/90">How can we assist you today?</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp quick menu"
                className="p-0.5 text-white/80 hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="divide-y divide-white/10">
              {actions.map((action) => {
                const Icon = action.icon;
                return (
                  <li key={action.label}>
                    <a
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-white/10 hover:text-gold"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-gold" />
                      <span>{action.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={restaurant.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-whatsapp px-4 py-2.5 font-condensed text-xs font-extrabold tracking-wider text-white uppercase hover:bg-whatsapp-hover"
            >
              <MessageCircle className="h-4 w-4" />
              Open WhatsApp Chat ({restaurant.phoneLocal})
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close WhatsApp menu" : "Open WhatsApp quick enquiries"}
        className="group flex h-13 items-center gap-2 rounded-full border-2 border-gold bg-whatsapp px-4 text-white shadow-xl transition-transform hover:scale-105 hover:bg-whatsapp-hover active:scale-95"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <>
            <MessageCircle className="h-5 w-5 shrink-0 fill-white/15" />
            <span className="font-condensed hidden text-sm font-extrabold tracking-wider uppercase sm:inline">
              WhatsApp
            </span>
          </>
        )}
      </button>
    </div>
  );
}
