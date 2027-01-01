"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import { CartWheelIcon } from "@/components/icons/TraditionalIcons";
import { FadeIn } from "@/components/layout/MotionWrapper";

export function HeritageSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section id="heritage" className="py-12 sm:py-20 bg-parchment">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] w-full rounded-sm overflow-hidden border border-border-warm bg-ink/10">
              <Image
                src="/images/heritage-ground.jpg"
                alt="Sri Lankan village spectators gathered along wooden railings watching a traditional bullock cart race"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-xs text-ink-muted italic mt-2.5">
              {t.heritage.caption}
            </p>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#b82210] mb-1.5">
              {t.heritage.eyebrow}
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-ink leading-tight">
              {t.heritage.title}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-3.5 leading-relaxed">
              {t.heritage.body}
            </p>

            <div className="mt-5 space-y-3 border-t border-border-warm pt-5">
              <div className="flex items-start gap-3">
                <CartWheelIcon className="w-5 h-5 text-brass shrink-0 mt-0.5" />
                <p className="text-sm text-ink-muted leading-relaxed">
                  <strong className="text-ink">{t.heritage.point1Title}</strong>{" "}
                  {t.heritage.point1Body}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CartWheelIcon className="w-5 h-5 text-brass shrink-0 mt-0.5" />
                <p className="text-sm text-ink-muted leading-relaxed">
                  <strong className="text-ink">{t.heritage.point2Title}</strong>{" "}
                  {t.heritage.point2Body}
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
