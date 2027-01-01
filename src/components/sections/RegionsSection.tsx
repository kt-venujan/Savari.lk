"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import { REGIONAL_CIRCUITS, ProvinceKey, pickText } from "@/data/races";
import {
  MapPinLankaIcon,
  OrnamentalDivider,
} from "@/components/icons/TraditionalIcons";
import { FadeIn } from "@/components/layout/MotionWrapper";

const REGION_IMAGES: Record<ProvinceKey, string> = {
  northern: "/images/region-northern.jpg",
  north_western: "/images/region-wayamba.jpg",
  western: "/images/region-western.jpg",
  southern: "/images/region-southern.jpg",
};

export function RegionsSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section id="regions" className="py-12 sm:py-20 bg-ink text-parchment">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-light mb-1.5">
            {t.regions.eyebrow}
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white leading-tight">
            {t.regions.title}
          </h2>
          <p className="hidden sm:block text-sm sm:text-base text-parchment/75 mt-2.5 leading-relaxed">
            {t.regions.subtitle}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {REGIONAL_CIRCUITS.map((circuit) => (
            <div
              key={circuit.id}
              className="p-[3px] rounded-sm border border-dashed border-brass animate-gold-outer"
            >
              <div
                className={`h-full bg-[#23271f] rounded-sm overflow-hidden flex flex-col justify-between border ${
                  circuit.featured
                    ? "border-brass/60"
                    : "border-white/10"
                }`}
              >
              <div>
                <div className="relative h-40 w-full bg-black/30">
                  <Image
                    src={REGION_IMAGES[circuit.id]}
                    alt={pickText(circuit.region, lang)}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-4 sm:p-5 pb-0">
                  <div className="flex items-center gap-1.5 mb-2">
                    <MapPinLankaIcon className="w-4 h-4 text-brass-light shrink-0" />
                    <h3 className="font-serif text-base sm:text-lg font-bold text-white leading-snug">
                      {pickText(circuit.region, lang)}
                    </h3>
                  </div>
                  <p className="text-xs text-parchment/70 leading-relaxed">
                    {pickText(circuit.districts, lang)}
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5 pt-3.5 mt-auto border-t border-white/10 space-y-2.5">
                <div className="flex items-center justify-between gap-2 bg-black/25 border border-white/10 rounded-sm px-3 h-[38px]">
                  <span className="text-[11px] font-medium text-parchment/70">
                    {t.regions.clubsLabel.replace(":", "")}
                  </span>
                  <span className="text-xs font-bold text-white whitespace-nowrap">
                    {circuit.registeredClubs} {t.regions.registeredUnit}
                  </span>
                </div>

                <div className="bg-black/25 border-l-2 border-brass rounded-r-sm px-3 py-2 h-[66px] flex flex-col justify-center">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-parchment/60 mb-0.5">
                    {t.regions.notableLabel.replace(":", "")}
                  </span>
                  <span className="text-xs font-semibold text-white line-clamp-2 leading-snug">
                    {pickText(circuit.famousTrack, lang)}
                  </span>
                </div>
              </div>
              </div>
            </div>
          ))}
        </div>

        <OrnamentalDivider className="mt-12 sm:mt-16 opacity-35" />
      </div>
    </section>
  );
}
