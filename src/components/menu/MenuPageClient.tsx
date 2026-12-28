"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MenuSection } from "@/components/menu/MenuSection";
import { WhatsAppQuickStrip } from "@/components/sections/WhatsAppQuickStrip";
import { getPublishedCategories } from "@/data/menu";
import type { MenuCategoryId } from "@/types/menu";

export function MenuPageClient() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const validIds = getPublishedCategories().map((c) => c.id);

  const initialCategory: MenuCategoryId | "all" =
    categoryParam && validIds.includes(categoryParam as MenuCategoryId)
      ? (categoryParam as MenuCategoryId)
      : "all";

  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | "all">(initialCategory);

  useEffect(() => {
    if (categoryParam && validIds.includes(categoryParam as MenuCategoryId)) {
      setActiveCategory(categoryParam as MenuCategoryId);
    } else if (!categoryParam) {
      setActiveCategory("all");
    }
  }, [categoryParam, validIds]);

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
        onCategoryChange={setActiveCategory}
        headingLevel="h1"
      />
      <WhatsAppQuickStrip />
    </div>
  );
}
