"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import { BULL_MARKET_PREVIEW, pickText } from "@/data/races";
import {
  TradeSealIcon,
  BullHeadIcon,
  MapPinLankaIcon,
} from "@/components/icons/TraditionalIcons";

export function MarketplacePreviewSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="marketplace"
      className="pt-12 sm:pt-20 pb-8 sm:pb-12 bg-linen border-t border-border-warm"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-brass/20 border border-brass/50 text-ink text-xs font-bold mb-3">
              <TradeSealIcon className="w-4 h-4 text-crimson shrink-0" />
              <span>{t.marketplace.badge}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-ink leading-tight">
              {t.marketplace.title}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-2.5 leading-relaxed">
              {t.marketplace.subtitle}
            </p>
          </div>

          <div className="bg-cream border border-border-warm px-4 py-3 rounded-sm text-xs sm:text-sm text-ink-muted lg:max-w-xs">
            <span className="font-semibold text-ink block mb-0.5">
              {t.marketplace.previewNoticeTitle}
            </span>
            {t.marketplace.previewNoticeBody}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {BULL_MARKET_PREVIEW.map((bull) => (
            <article
              key={bull.id}
              className="bg-cream border border-border-warm rounded-sm overflow-hidden flex flex-col"
            >
              <div className="relative h-52 sm:h-56 w-full bg-ink/10">
                <Image
                  src={bull.image}
                  alt={pickText(bull.name, lang)}
                  fill
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 bg-ink/85 text-brass-light text-[11px] font-bold px-2.5 py-1 rounded-sm">
                  {t.marketplace.previewTag}
                </span>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-ink leading-snug">
                      {pickText(bull.name, lang)}
                    </h3>
                    <span className="text-xs font-semibold text-crimson shrink-0">
                      {pickText(bull.age, lang)}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted mb-3">
                    {pickText(bull.breed, lang)}
                  </p>

                  <div className="space-y-1.5 text-xs sm:text-sm text-ink-muted border-t border-border-warm pt-3">
                    <div className="flex items-center gap-2">
                      <MapPinLankaIcon className="w-4 h-4 text-brass shrink-0" />
                      <span>{pickText(bull.district, lang)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BullHeadIcon className="w-4 h-4 text-brass shrink-0" />
                      <span>{pickText(bull.trackClass, lang)}</span>
                    </div>
                    <p className="text-xs text-ink pt-1 font-medium">
                      {pickText(bull.record, lang)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border-warm flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[11px] text-ink-muted">
                      {t.marketplace.estValuation}
                    </span>
                    <span className="font-serif text-sm sm:text-base font-bold text-ink">
                      {bull.estimatedRange}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-ink-muted bg-linen px-2.5 py-1 rounded-sm border border-border-warm shrink-0">
                    {t.marketplace.opensSoon}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
