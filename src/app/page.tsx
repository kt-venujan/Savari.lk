import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { LiveRacesSection } from "@/components/sections/LiveRacesSection";
import { MarketplacePreviewSection } from "@/components/sections/MarketplacePreviewSection";
import { WaitlistSection } from "@/components/sections/WaitlistSection";
import { RegionsSection } from "@/components/sections/RegionsSection";
import { HeritageSection } from "@/components/sections/HeritageSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <LiveRacesSection />
      <MarketplacePreviewSection />
      <WaitlistSection />
      <RegionsSection />
      <HeritageSection />
    </>
  );
}
