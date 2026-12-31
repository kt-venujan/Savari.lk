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
    <section id="regions" className="py-12 sm:py-20 bg-parchment">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-crimson mb-1.5">
            {t.regions.eyebrow}
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-ink leading-tight">
            {t.regions.title}
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-2.5 leading-relaxed">
            {t.regions.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {REGIONAL_CIRCUITS.map((circuit) => (
            <div
              key={circuit.id}
              className={`bg-cream rounded-sm overflow-hidden flex flex-col justify-between border ${
                circuit.featured
                  ? "border-crimson/60 ring-1 ring-crimson/15"
                  : "border-border-warm"
              }`}
            >
              <div>
                <div className="relative h-40 w-full bg-ink/10">
                  <Image
                    src={REGION_IMAGES[circuit.id]}
                    alt={pickText(circuit.region, lang)}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute top-2.5 right-2.5 bg-ink/85 text-brass-light text-[11px] font-bold px-2 py-0.5 rounded-sm">
                    {circuit.activeTracks} {t.regions.tracksUnit}
                  </span>
                </div>

                <div className="p-4 sm:p-5 pb-0">
                  <div className="flex items-center gap-1.5 mb-2">
                    <MapPinLankaIcon className="w-4 h-4 text-crimson shrink-0" />
                    <h3 className="font-serif text-base sm:text-lg font-bold text-ink leading-snug">
                      {pickText(circuit.region, lang)}
                    </h3>
                  </div>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {pickText(circuit.districts, lang)}
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5 pt-3.5 mt-4 border-t border-border-warm space-y-2.5">
                <div className="flex items-center justify-between gap-2 bg-parchment border border-border-warm/80 rounded-sm px-3 py-2">
                  <span className="text-[11px] font-medium text-ink-muted">
                    {t.regions.clubsLabel.replace(":", "")}
                  </span>
                  <span className="text-xs font-bold text-ink">
                    {circuit.registeredClubs} {t.regions.registeredUnit}
                  </span>
                </div>

                <div className="bg-linen/60 border-l-2 border-crimson rounded-r-sm px-3 py-2">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                    {t.regions.notableLabel.replace(":", "")}
                  </span>
                  <span className="text-xs font-semibold text-ink">
                    {pickText(circuit.famousTrack, lang)}
                  </span>
                </div>

                <div className="inline-flex w-full items-center justify-center bg-brass/15 border border-brass/40 text-ink text-[11px] font-semibold px-2.5 py-1.5 rounded-sm text-center leading-snug">
                  {pickText(circuit.seasonNote, lang)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <OrnamentalDivider className="mt-12 sm:mt-16" />
      </div>
    </section>
  );
}
