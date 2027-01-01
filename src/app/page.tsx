import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedMatchSection } from "@/components/sections/FeaturedMatchSection";
import { LiveRacesSection } from "@/components/sections/LiveRacesSection";
import { MarketplacePreviewSection } from "@/components/sections/MarketplacePreviewSection";
import { RegionsSection } from "@/components/sections/RegionsSection";
import { HeritageSection } from "@/components/sections/HeritageSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedMatchSection />
      <LiveRacesSection />
      <MarketplacePreviewSection />
      <RegionsSection />
      <HeritageSection />
    </>
  );
}
