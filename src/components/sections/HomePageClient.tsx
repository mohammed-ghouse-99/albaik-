import { HeroSection } from "@/components/sections/HeroSection";
import { WhatsAppQuickStrip } from "@/components/sections/WhatsAppQuickStrip";
import { CategoryExplorer } from "@/components/sections/CategoryExplorer";
import { FeaturedDishesSection } from "@/components/sections/FeaturedDishesSection";
import { SignatureShowcases } from "@/components/sections/SignatureShowcases";
import { OffersSection } from "@/components/sections/OffersSection";
import { FamilyDiningPreview } from "@/components/sections/FamilyDiningPreview";
import { VisitSection } from "@/components/sections/VisitSection";
import { InstagramSection } from "@/components/sections/InstagramSection";

export function HomePageClient() {
  return (
    <>
      <HeroSection />
      <WhatsAppQuickStrip />
      <CategoryExplorer />
      <FeaturedDishesSection />
      <SignatureShowcases />
      <OffersSection />
      <FamilyDiningPreview />
      <VisitSection />
      <InstagramSection />
    </>
  );
}
