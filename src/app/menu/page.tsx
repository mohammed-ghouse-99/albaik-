import { Suspense } from "react";
import type { Metadata } from "next";
import { restaurant } from "@/config/restaurant";
import { MenuPageClient } from "@/components/menu/MenuPageClient";

export const metadata: Metadata = {
  title: "Full Digital Menu",
  description: `Browse burgers, wraps, pizzas, fries, Arabian chicken & fish mandi, starters, kababs, curries and rotis at ${restaurant.name} in Moin Bagh. Order directly on WhatsApp.`,
};

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream pt-28" />}>
      <MenuPageClient />
    </Suspense>
  );
}
