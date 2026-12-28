"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDownRight, MapPin, MessageCircle, Users, UtensilsCrossed } from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { MENU_IMAGES } from "@/data/menu";
import { BrandMark } from "@/components/ui/BrandMark";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-crimson-dark pt-24 pb-14 text-white lg:min-h-[92vh] lg:pt-28 lg:pb-20"
    >
      {/* Full-bleed background feast photograph */}
      <div className="absolute inset-0">
        <Image
          src={MENU_IMAGES.heroFeast}
          alt="Lavish spread of crispy broasted chicken, Arabian mandi, signature burgers, loaded fries and grilled kababs at AL BAIK Hyderabad by OHAD Group"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[65%_center] sm:object-center"
        />
        {/* Rich directional editorial scrim — strong readability on left, golden feast shining on right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#230707]/95 via-[#4A0D0D]/82 to-[#171717]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-transparent to-[#171717]/55"
        />
        <div aria-hidden="true" className="pattern-arabian-dark absolute inset-0 opacity-60" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {/* Ribbon Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-3"
            >
              <span className="ribbon-tag inline-block bg-gold px-5 py-1.5 font-condensed text-xs font-extrabold tracking-[0.18em] text-deep-red uppercase shadow-md sm:text-sm">
                OHAD Group · Moin Bagh, Hyderabad
              </span>
            </motion.div>

            {/* Primary Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-[3.3rem] leading-[0.94] tracking-tight text-white uppercase drop-shadow-lg sm:text-7xl md:text-8xl lg:text-[6.2rem]"
            >
              BIG FLAVOURS.
              <br />
              <span className="text-gold">BIGGER CRAVINGS.</span>
            </motion.h1>

            {/* Supporting Headline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="font-condensed mt-5 text-2xl font-bold tracking-wide text-cream sm:text-3xl"
            >
              Crispy Chicken. Arabian Mandi. Unforgettable Taste.
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-4 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg"
            >
              Discover bold flavours, crispy bites, delicious Arabian mandi and exciting combos at{" "}
              <strong className="font-semibold text-white">{restaurant.name}</strong>. Your next
              favourite meal awaits in Moin Bagh.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 bg-crimson px-7 py-4 font-condensed text-base font-extrabold tracking-wider text-white uppercase shadow-xl transition-all hover:bg-crimson-bright hover:shadow-2xl"
              >
                <UtensilsCrossed className="h-4 w-4 text-gold" />
                Explore Our Menu
                <ArrowDownRight className="h-4 w-4" />
              </Link>

              <a
                href={buildWhatsAppUrl(whatsappMessages.placeOrderDirect())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-gold bg-gold px-7 py-3.5 font-condensed text-base font-extrabold tracking-wider text-charcoal uppercase shadow-xl transition-all hover:bg-gold-hover"
              >
                <MessageCircle className="h-5 w-5" />
                Order on WhatsApp
              </a>
            </motion.div>

            {/* Grounded Restaurant Highlights — zero fabricated metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/15 pt-5 text-xs font-semibold tracking-wider text-cream/90 uppercase sm:text-sm"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-gold" />
                {restaurant.locationShort}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-gold" />
                Family Dining Enquiries
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UtensilsCrossed className="h-4 w-4 text-gold" />
                Takeaway Orders
              </span>
            </motion.div>
          </div>

          {/* Authentic Brand Stamp on right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="hidden flex-col items-end lg:col-span-4 lg:flex"
          >
            <div className="relative flex flex-col items-center">
              <div className="rounded-full bg-crimson-dark/50 p-3 ring-1 ring-gold/40 backdrop-blur-xs">
                <BrandMark size="hero" priority className="border-[3px] shadow-2xl" />
              </div>
              <div className="mt-4 border-l-2 border-gold bg-charcoal/85 px-4 py-3 text-right backdrop-blur-xs">
                <p className="font-condensed text-xs font-extrabold tracking-[0.18em] text-gold uppercase">
                  OHAD Group Hospitality
                </p>
                <a
                  href={restaurant.telUrl}
                  className="font-display text-2xl tracking-wider text-white hover:text-gold"
                >
                  {restaurant.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Golden bottom divider bar */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-gold" />
    </section>
  );
}
