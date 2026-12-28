"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { MenuSection } from "@/components/menu/MenuSection";
import { WhatsAppQuickStrip } from "@/components/sections/WhatsAppQuickStrip";
import { getPublishedCategories } from "@/data/menu";
import type { MenuCategoryId } from "@/types/menu";

const VALID_CATEGORY_IDS = new Set<string>(getPublishedCategories().map((c) => c.id));

export function MenuPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const activeCategory: MenuCategoryId | "all" =
    categoryParam && VALID_CATEGORY_IDS.has(categoryParam)
      ? (categoryParam as MenuCategoryId)
      : "all";

  const handleCategoryChange = (nextCategory: MenuCategoryId | "all") => {
    if (nextCategory === "all") {
      router.replace("/menu", { scroll: false });
    } else {
      router.replace(`/menu?category=${nextCategory}`, { scroll: false });
    }
  };

  return (
    <div className="pt-[74px]">
      <div className="border-b-4 border-gold bg-crimson-dark py-6 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-condensed text-xs font-extrabold tracking-[0.2em] text-gold uppercase">
            AL BAIK Hyderabad by OHAD Group · Moin Bagh
          </p>
          <p className="mt-1 text-sm text-cream/85">
            Select items below to build your cart and send your order directly on WhatsApp.
          </p>
        </div>
      </div>
      <MenuSection
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        headingLevel="h1"
      />
      <WhatsAppQuickStrip />
    </div>
  );
}
