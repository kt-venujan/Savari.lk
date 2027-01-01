"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import {
  TradeSealIcon,
  BullHeadIcon,
} from "@/components/icons/TraditionalIcons";
import { FadeIn } from "@/components/layout/MotionWrapper";

const COPY = {
  ta: {
    badge: "விரைவில்",
    title: "காளை வாங்கல் & விற்றல்",
    note: "வடக்கு மாகாண பந்தயக் காளைகளுக்கான நம்பகமான தளம்.",
    buy: "காளை வாங்க",
    sell: "காளை விற்க",
  },
  si: {
    badge: "ළඟදීම",
    title: "ගොන් මිලදී ගැනීම සහ විකිණීම",
    note: "උතුරු පළාතේ ධාවන ගොනුන් සඳහා විශ්වාසදායී වේදිකාවක්.",
    buy: "ගොනුන් මිලදී ගන්න",
    sell: "ගොනුන් විකුණන්න",
  },
  en: {
    badge: "Coming Soon",
    title: "Buy & Sell Racing Bulls",
    note: "A trusted local exchange for Northern Province racing bulls.",
    buy: "Buy Bulls",
    sell: "Sell Bulls",
  },
};

export function MarketplacePreviewSection() {
  const { lang } = useLanguage();
  const c = COPY[lang];

  return (
    <section
      id="marketplace"
      className="relative w-full min-h-[280px] sm:min-h-[340px] bg-ink overflow-hidden flex items-center justify-center"
    >
      {/* 5-Photo Heritage Collage Background (2 left · 1 tall center · 2 right) */}
      <div
        className="absolute inset-0 grid grid-cols-1 md:grid-cols-3 gap-0"
        aria-hidden="true"
      >
        {/* Left stacked pair */}
        <div className="hidden md:grid grid-rows-2 h-full">
          <div className="relative w-full h-full">
            <Image
              src="/images/bull-1.jpg"
              alt=""
              fill
              className="object-cover object-center"
            />
          </div>
          <div className="relative w-full h-full">
            <Image
              src="/images/bull-2.jpg"
              alt=""
              fill
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Center tall focal image (Kaalai) */}
        <div className="relative w-full h-full">
          <Image
            src="/images/bull-champion.jpg"
            alt=""
            fill
            className="object-cover object-center"
          />
        </div>

        {/* Right stacked pair */}
        <div className="hidden md:grid grid-rows-2 h-full">
          <div className="relative w-full h-full">
            <Image
              src="/images/bull-3.jpg"
              alt=""
              fill
              className="object-cover object-center"
            />
          </div>
          <div className="relative w-full h-full">
            <Image
              src="/images/bull-4.jpg"
              alt=""
              fill
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Dark scrim for crisp centered text readability */}
      <div className="absolute inset-0 bg-black/58" aria-hidden="true" />

      {/* Centered Foreground Title & Coming Soon Badge */}
      <FadeIn className="relative z-10 text-center px-4 sm:px-6 py-12 sm:py-16 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brass text-ink text-xs font-bold uppercase tracking-wider mb-4 shadow-md">
          <TradeSealIcon className="w-3.5 h-3.5 shrink-0" />
          <span>{c.badge}</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
          {c.title}
        </h2>

        <p className="text-sm sm:text-base text-parchment/90 mt-3 drop-shadow-sm">
          {c.note}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full">
            <BullHeadIcon className="w-4 h-4 text-brass-light" />
            <span>{c.buy}</span>
          </span>
          <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full">
            <BullHeadIcon className="w-4 h-4 text-brass-light" />
            <span>{c.sell}</span>
          </span>
        </div>
      </FadeIn>
    </section>
  );
}
