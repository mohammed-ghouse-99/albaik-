import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Users } from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { MENU_IMAGES } from "@/data/menu";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

export function FamilyDiningPreview() {
  return (
    <section className="bg-cream py-16 text-charcoal lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <p className="font-condensed inline-flex items-center gap-2 text-sm font-extrabold tracking-[0.2em] text-crimson uppercase">
            <Users className="h-4 w-4" />
            Family &amp; Group Dining
          </p>
          <h2 className="font-display mt-2 text-5xl leading-[0.95] text-charcoal uppercase sm:text-6xl">
            GREAT FOOD.
            <br />
            <span className="text-crimson">BETTER TOGETHER.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-charcoal/80 sm:text-lg">
            Bring your family and friends together over delicious Arabian mandi, crispy chicken,
            kebabs and exciting combos at {restaurant.name}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/family-dining"
              className="inline-flex items-center gap-2 bg-crimson px-6 py-3.5 font-condensed text-base font-extrabold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-deep-red"
            >
              Family Dining Enquiries
              <ArrowRight className="h-4 w-4 text-gold" />
            </Link>
            <a
              href={buildWhatsAppUrl(whatsappMessages.familyDining())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-whatsapp px-6 py-3.5 font-condensed text-base font-extrabold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-whatsapp-hover"
            >
              <MessageCircle className="h-5 w-5" />
              Message on WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] overflow-hidden border-4 border-beige-dark shadow-xl">
            <Image
              src={MENU_IMAGES.familyDining}
              alt="Abundant family dining table with Arabian mandi, broasted chicken, burgers, fries and kababs"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
