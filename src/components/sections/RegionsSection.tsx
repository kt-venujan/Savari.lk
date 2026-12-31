"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import { REGIONAL_CIRCUITS, pickText } from "@/data/races";
import {
  MapPinLankaIcon,
  OrnamentalDivider,
} from "@/components/icons/TraditionalIcons";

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
              className={`bg-cream rounded-sm p-5 flex flex-col justify-between border ${
                circuit.featured
                  ? "border-crimson/60 ring-1 ring-crimson/15"
                  : "border-border-warm"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <MapPinLankaIcon className="w-5 h-5 text-crimson" />
                  <span className="text-xs font-bold text-brass">
                    {circuit.activeTracks} {t.regions.tracksUnit}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-ink leading-snug">
                  {pickText(circuit.region, lang)}
                </h3>
                <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                  {pickText(circuit.districts, lang)}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border-warm text-xs space-y-1.5">
                <p className="text-ink">
                  <span className="text-ink-muted">{t.regions.clubsLabel} </span>
                  <span className="font-semibold">
                    {circuit.registeredClubs} {t.regions.registeredUnit}
                  </span>
                </p>
                <p className="text-ink">
                  <span className="text-ink-muted">{t.regions.notableLabel} </span>
                  <span className="font-medium">
                    {pickText(circuit.famousTrack, lang)}
                  </span>
                </p>
                <p className="text-crimson font-medium pt-0.5">
                  {pickText(circuit.seasonNote, lang)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <OrnamentalDivider className="mt-12 sm:mt-16" />
      </div>
    </section>
  );
}
