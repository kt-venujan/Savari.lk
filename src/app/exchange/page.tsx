import React from "react";
import { MarketplacePreviewSection } from "@/components/sections/MarketplacePreviewSection";
import { WaitlistSection } from "@/components/sections/WaitlistSection";

export default function ExchangePage() {
  return (
    <>
      <MarketplacePreviewSection />
      <WaitlistSection />
    </>
  );
}
