"use client";

import { useState } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhatsAppQuickStrip } from "@/components/sections/WhatsAppQuickStrip";
import { CategoryExplorer } from "@/components/sections/CategoryExplorer";
import { SignatureShowcases } from "@/components/sections/SignatureShowcases";
import { MenuSection } from "@/components/menu/MenuSection";
import { OffersSection } from "@/components/sections/OffersSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FamilyDiningSection } from "@/components/sections/FamilyDiningSection";
import { PlatformsSection } from "@/components/sections/PlatformsSection";
import { VisitSection } from "@/components/sections/VisitSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import type { MenuCategoryId } from "@/types/menu";

export function HomePageClient() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | "all">("all");

  return (
    <>
      <HeroSection />
      <WhatsAppQuickStrip />
      <CategoryExplorer onSelectCategory={setActiveCategory} />
      <SignatureShowcases onSelectCategory={setActiveCategory} />
      <MenuSection
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <OffersSection />
      <AboutSection />
      <FamilyDiningSection />
      <PlatformsSection />
      <VisitSection />
      <InstagramSection />
    </>
  );
}
