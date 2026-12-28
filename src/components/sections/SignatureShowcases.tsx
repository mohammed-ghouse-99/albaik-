"use client";

import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { MENU_IMAGES } from "@/data/menu";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import type { MenuCategoryId } from "@/types/menu";

interface SignatureShowcasesProps {
  onSelectCategory?: (categoryId: MenuCategoryId) => void;
}

export function SignatureShowcases({ onSelectCategory }: SignatureShowcasesProps) {
  const goToCategory = (categoryId: MenuCategoryId) => {
    if (onSelectCategory) onSelectCategory(categoryId);
    const el = document.getElementById("menu");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div id="showcases" aria-label="Signature food showcases">
      {/* 1. Crispy Broasted Chicken — Bold Crimson */}
      <section className="pattern-arabian-dark overflow-hidden bg-crimson text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <span className="ribbon-tag inline-block bg-gold px-4 py-1 font-condensed text-xs font-extrabold tracking-[0.16em] text-deep-red uppercase">
              House Signature
            </span>
            <h2 className="font-display mt-5 text-5xl leading-[0.95] text-white uppercase sm:text-6xl lg:text-7xl">
              THE CRUNCH
              <br />
              <span className="text-gold">YOU CRAVE.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cream/90 sm:text-lg">
              Golden, flaky, freshly prepared crispy broasted chicken served with classic dips —
              made for sharing with family and friends in Moin Bagh.
            </p>
            <p className="mt-3 text-sm text-gold/95">
              Connect with our kitchen on WhatsApp for available broasted packs and current prices.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(whatsappMessages.broastedEnquiry())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gold px-6 py-3.5 font-condensed text-base font-extrabold tracking-wider text-charcoal uppercase shadow-lg transition-colors hover:bg-gold-hover"
              >
                <MessageCircle className="h-5 w-5" />
                Enquire on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => goToCategory("broasted-chicken")}
                className="inline-flex items-center gap-2 border-2 border-white/40 px-5 py-3 font-condensed text-base font-bold tracking-wider text-white uppercase transition-colors hover:border-gold hover:text-gold"
              >
                View Category
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden border-4 border-gold shadow-2xl">
              <Image
                src={MENU_IMAGES.broastedChicken}
                alt="Golden extra-crispy broasted chicken served with garlic dip and spicy red sauce"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Arabian Mandi — Warm Cream */}
      <section className="overflow-hidden bg-cream text-charcoal">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden border-4 border-deep-red shadow-2xl">
              <Image
                src={MENU_IMAGES.chickenMandi}
                alt="Aromatic saffron Arabian chicken mandi platter served with fried onions and roasted nuts"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute right-4 bottom-4 bg-charcoal/90 px-4 py-2 text-right text-white">
                <p className="font-condensed text-[11px] font-bold tracking-[0.14em] text-gold uppercase">
                  Chicken Mandi
                </p>
                <p className="font-display text-2xl leading-none">FROM ₹220</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <p className="font-condensed text-sm font-extrabold tracking-[0.2em] text-crimson uppercase">
              Arabian Hospitality
            </p>
            <h2 className="font-display mt-2 text-5xl leading-[0.95] text-charcoal uppercase sm:text-6xl lg:text-7xl">
              A FEAST WITH
              <br />
              <span className="text-crimson">ARABIAN SOUL.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal/80 sm:text-lg">
              Fragrant rice, classic Chicken Mandi, rich Chicken Juicy Mandi, and Fish Mandi options
              crafted for solo meals or generous family platters.
            </p>
            <ul className="mt-6 space-y-2 border-l-4 border-gold pl-4 text-sm font-semibold text-charcoal/85">
              <li>Chicken Mandi — 1, 2 &amp; 4 Pieces (₹220 / ₹400 / ₹700)</li>
              <li>Chicken Juicy Mandi — 1, 2 &amp; 4 Pieces (₹250 / ₹450 / ₹800)</li>
              <li>Fish Mandi, Juicy &amp; Broasted options from ₹320</li>
            </ul>
            <button
              type="button"
              onClick={() => goToCategory("chicken-mandi")}
              className="mt-8 inline-flex items-center gap-2 bg-crimson px-7 py-3.5 font-condensed text-base font-extrabold tracking-wider text-white uppercase shadow-lg transition-colors hover:bg-deep-red"
            >
              Explore Mandi Menu
              <ArrowRight className="h-4 w-4 text-gold" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Burgers & Combos — Charcoal Black */}
      <section className="overflow-hidden bg-charcoal text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <p className="font-condensed text-sm font-extrabold tracking-[0.2em] text-gold uppercase">
              Single or Combo
            </p>
            <h2 className="font-display mt-2 text-5xl leading-[0.95] text-white uppercase sm:text-6xl lg:text-7xl">
              STACKED WITH
              <br />
              <span className="text-gold">FLAVOUR.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cream/85 sm:text-lg">
              From our AL-BAIK Signature Burger and Chicken Zinger to the Double Mac Burger — order
              single or upgrade to a combo with fries and a small cold drink.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-2 border-y border-white/15 py-4 text-center">
              <div>
                <p className="font-condensed text-[11px] font-bold tracking-wider text-gold uppercase">
                  Zinger
                </p>
                <p className="font-display text-2xl">₹120</p>
              </div>
              <div className="border-x border-white/15">
                <p className="font-condensed text-[11px] font-bold tracking-wider text-gold uppercase">
                  Signature
                </p>
                <p className="font-display text-2xl">₹159</p>
              </div>
              <div>
                <p className="font-condensed text-[11px] font-bold tracking-wider text-gold uppercase">
                  Double Mac
                </p>
                <p className="font-display text-2xl">₹199</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => goToCategory("burgers")}
              className="mt-8 inline-flex items-center gap-2 bg-gold px-7 py-3.5 font-condensed text-base font-extrabold tracking-wider text-charcoal uppercase shadow-lg transition-colors hover:bg-gold-hover"
            >
              Shop Burgers &amp; Combos
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden border-4 border-crimson shadow-2xl">
              <Image
                src={MENU_IMAGES.signatureBurger}
                alt="Towering stacked crispy chicken burgers on a wooden board"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Wraps & Lite Bites — Soft Beige */}
      <section className="overflow-hidden bg-beige text-charcoal">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden border-4 border-white shadow-2xl">
              <Image
                src={MENU_IMAGES.wrapsFries}
                alt="Crispy chicken wraps cut diagonally beside loaded cheese and peri-peri fries"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <p className="font-condensed text-sm font-extrabold tracking-[0.2em] text-crimson uppercase">
              Quick Bites &amp; Combos
            </p>
            <h2 className="font-display mt-2 text-5xl leading-[0.95] text-charcoal uppercase sm:text-6xl lg:text-7xl">
              SMALL BITES.
              <br />
              <span className="text-crimson">BIG SATISFACTION.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal/80 sm:text-lg">
              Crispy Chicken, Mexican, Fish and Jumbo Double wraps paired with classic French Fries,
              Peri Peri, Cheese, and Loaded Fries.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => goToCategory("wraps")}
                className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 font-condensed text-base font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-crimson"
              >
                Explore Wraps
                <ArrowRight className="h-4 w-4 text-gold" />
              </button>
              <button
                type="button"
                onClick={() => goToCategory("lite-bites")}
                className="inline-flex items-center gap-2 border-2 border-charcoal bg-transparent px-6 py-3 font-condensed text-base font-extrabold tracking-wider text-charcoal uppercase transition-colors hover:border-crimson hover:text-crimson"
              >
                View Fries
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
