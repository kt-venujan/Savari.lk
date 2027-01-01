"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import {
  TrackFlagIcon,
  BullHeadIcon,
} from "@/components/icons/TraditionalIcons";
import { FadeIn, AnimatedCounter } from "@/components/layout/MotionWrapper";

export function HeroSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section className="relative border-b border-border-warm bg-ink text-parchment overflow-hidden min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] flex items-center">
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

      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <FadeIn className="max-w-3xl">
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-cream leading-[1.18] mb-4 sm:mb-6 min-h-[76px] sm:min-h-[116px] lg:min-h-[140px]">
            {t.hero.title}
          </h1>

          <p className="hidden sm:block text-sm sm:text-lg text-parchment/90 leading-relaxed max-w-2xl mb-7 sm:mb-9 min-h-[48px] sm:min-h-[58px]">
            {t.hero.subtitle}
          </p>

          <div className="grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4">
            <Link
              href="/races"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 bg-crimson hover:bg-crimson-dark text-cream font-semibold px-3 py-2.5 sm:px-6 sm:py-3.5 rounded-sm border border-crimson-dark transition-colors min-h-[42px] sm:min-h-[48px] sm:min-w-[220px] text-xs sm:text-base whitespace-nowrap"
            >
              <TrackFlagIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>{t.hero.ctaRaces}</span>
            </Link>
            <Link
              href="/exchange"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 bg-parchment/15 hover:bg-parchment/25 text-cream font-semibold px-3 py-2.5 sm:px-6 sm:py-3.5 rounded-sm border border-parchment/35 backdrop-blur-xs transition-colors min-h-[42px] sm:min-h-[48px] sm:min-w-[220px] text-xs sm:text-base whitespace-nowrap"
            >
              <BullHeadIcon className="w-4 h-4 sm:w-5 sm:h-5 text-brass-light shrink-0" />
              <span>{t.hero.ctaExchange}</span>
            </Link>
          </div>
        </FadeIn>

        <FadeIn delay={0.12} className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-parchment/20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-brass-light">
              <AnimatedCounter to={18} suffix="+" />
            </p>
            <p className="text-[11px] sm:text-xs text-parchment/80 mt-0.5 leading-snug">
              {t.hero.stats.northern}
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-brass-light">
              <AnimatedCounter to={43} suffix="+" />
            </p>
            <p className="text-[11px] sm:text-xs text-parchment/80 mt-0.5 leading-snug">
              {t.hero.stats.tracks}
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-brass-light">
              <AnimatedCounter to={93} />
            </p>
            <p className="text-[11px] sm:text-xs text-parchment/80 mt-0.5 leading-snug">
              {t.hero.stats.clubs}
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-brass-light">
              {lang === "ta" ? "விரைவில்" : lang === "si" ? "ළඟදීම" : "Soon"}
            </p>
            <p className="text-[11px] sm:text-xs text-parchment/80 mt-0.5 leading-snug">
              {t.hero.stats.phase2}
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
