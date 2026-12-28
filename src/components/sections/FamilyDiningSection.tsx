"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { MapPin, MessageCircle, Phone, Users } from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { MENU_IMAGES } from "@/data/menu";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

export function FamilyDiningSection() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = whatsappMessages.familyDining({
      name,
      guests,
      preferredDate,
      preferredTime,
      notes,
    });
    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="family-dining" className="bg-beige py-16 text-charcoal lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Editorial Photo + Messaging */}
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

            <div className="mt-7 grid gap-3 sm:grid-cols-5">
              <div className="relative aspect-[16/10] overflow-hidden border-4 border-white shadow-xl sm:col-span-3 sm:aspect-[4/3]">
                <Image
                  src={MENU_IMAGES.familyDining}
                  alt="Abundant family dining table with Arabian mandi, broasted chicken, burgers, fries and kababs"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden border-4 border-white shadow-xl sm:col-span-2">
                <Image
                  src={restaurant.diningHallImage}
                  alt="OHAD Restaurant Group family dining hall in Moin Bagh, Hyderabad"
                  fill
                  sizes="(max-width: 1024px) 100vw, 22vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={restaurant.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-charcoal/25 bg-white px-4 py-2.5 font-condensed text-sm font-extrabold tracking-wider text-charcoal uppercase hover:border-crimson hover:text-crimson"
              >
                <MapPin className="h-4 w-4 text-crimson" />
                Get Directions
              </a>
              <a
                href={restaurant.telUrl}
                className="inline-flex items-center gap-2 border border-charcoal/25 bg-white px-4 py-2.5 font-condensed text-sm font-extrabold tracking-wider text-charcoal uppercase hover:border-crimson hover:text-crimson"
              >
                <Phone className="h-4 w-4 text-crimson" />
                Call {restaurant.phoneDisplay}
              </a>
            </div>
          </div>

          {/* WhatsApp Enquiry Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="border-t-4 border-crimson bg-white p-6 shadow-xl sm:p-8"
            >
              <h3 className="font-display text-3xl text-charcoal uppercase">
                SEND A DINING ENQUIRY
              </h3>
              <p className="mt-1.5 text-sm text-charcoal/70">
                Planning a family meal or group visit? Share your preferred details and we will open
                a prefilled WhatsApp enquiry for our team to confirm manually.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="dining-name"
                    className="mb-1 block text-xs font-bold tracking-wide text-charcoal/80 uppercase"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="dining-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-beige-dark bg-cream/60 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-crimson focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dining-guests"
                    className="mb-1 block text-xs font-bold tracking-wide text-charcoal/80 uppercase"
                  >
                    Number of Guests
                  </label>
                  <input
                    id="dining-guests"
                    type="number"
                    min={1}
                    max={100}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    placeholder="e.g. 6"
                    className="w-full border border-beige-dark bg-cream/60 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-crimson focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dining-date"
                    className="mb-1 block text-xs font-bold tracking-wide text-charcoal/80 uppercase"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="dining-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full border border-beige-dark bg-cream/60 px-3.5 py-2.5 text-sm text-charcoal focus:border-crimson focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="dining-time"
                    className="mb-1 block text-xs font-bold tracking-wide text-charcoal/80 uppercase"
                  >
                    Preferred Time
                  </label>
                  <input
                    id="dining-time"
                    type="text"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    placeholder="e.g. 8:30 PM"
                    className="w-full border border-beige-dark bg-cream/60 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-crimson focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="dining-notes"
                    className="mb-1 block text-xs font-bold tracking-wide text-charcoal/80 uppercase"
                  >
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    id="dining-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Group meal preferences or questions..."
                    className="w-full border border-beige-dark bg-cream/60 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-crimson focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 bg-whatsapp px-6 py-4 font-condensed text-base font-extrabold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-whatsapp-hover"
              >
                <MessageCircle className="h-5 w-5" />
                Send Family Dining Enquiry on WhatsApp
              </button>

              <p className="mt-3 text-[11px] leading-relaxed text-charcoal/65">
                All dining and group enquiries are subject to manual availability confirmation by
                our restaurant team on WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
