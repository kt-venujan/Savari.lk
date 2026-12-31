"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import {
  CartWheelIcon,
  TrackFlagIcon,
  BullHeadIcon,
} from "@/components/icons/TraditionalIcons";

export function HeroSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section className="relative border-b border-border-warm bg-ink text-parchment overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-race.jpg"
          alt="Traditional Sri Lankan bullock cart race on a sunlit red-earth track lined with palms"
          fill
          priority
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-24 lg:py-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-ink/75 border border-brass/50 text-brass-light text-[11px] sm:text-xs font-semibold tracking-wide mb-5">
            <CartWheelIcon className="w-4 h-4 text-brass shrink-0" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-cream leading-[1.18] mb-4 sm:mb-6">
            {t.hero.title}
          </h1>

          <p className="text-sm sm:text-lg text-parchment/90 leading-relaxed max-w-2xl mb-7 sm:mb-9">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <Link
              href="/races"
              className="inline-flex items-center justify-center gap-2.5 bg-crimson hover:bg-crimson-dark text-cream font-semibold px-6 py-3.5 rounded-sm border border-crimson-dark transition-colors min-h-[48px] text-sm sm:text-base"
            >
              <TrackFlagIcon className="w-5 h-5 shrink-0" />
              <span>{t.hero.ctaRaces}</span>
            </Link>
            <Link
              href="/exchange"
              className="inline-flex items-center justify-center gap-2.5 bg-parchment/15 hover:bg-parchment/25 text-cream font-semibold px-6 py-3.5 rounded-sm border border-parchment/35 backdrop-blur-xs transition-colors min-h-[48px] text-sm sm:text-base"
            >
              <BullHeadIcon className="w-5 h-5 text-brass-light shrink-0" />
              <span>{t.hero.ctaExchange}</span>
            </Link>
          </div>
        </div>

        <div className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-parchment/20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-brass-light">18+</p>
            <p className="text-[11px] sm:text-xs text-parchment/80 mt-0.5 leading-snug">
              {t.hero.stats.northern}
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-brass-light">43+</p>
            <p className="text-[11px] sm:text-xs text-parchment/80 mt-0.5 leading-snug">
              {t.hero.stats.tracks}
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-brass-light">93</p>
            <p className="text-[11px] sm:text-xs text-parchment/80 mt-0.5 leading-snug">
              {t.hero.stats.clubs}
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-brass-light">Phase II</p>
            <p className="text-[11px] sm:text-xs text-parchment/80 mt-0.5 leading-snug">
              {t.hero.stats.phase2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
