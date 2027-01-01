"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import {
  CalendarScrollIcon,
  MapPinLankaIcon,
  TrackFlagIcon,
} from "@/components/icons/TraditionalIcons";
import { FadeIn } from "@/components/layout/MotionWrapper";

interface SpotlightRace {
  id: string;
  image: string;
  targetIso?: string;
  mapsQuery: string;
  dateTime: { ta: string; si: string; en: string };
  title: { ta: string; si: string; en: string };
  location: { ta: string; si: string; en: string };
}

const SPOTLIGHT_RACES: SpotlightRace[] = [
  {
    id: "mullaitivu-vattappalai-2027",
    image: "/images/district-mullaitivu.jpg",
    targetIso: "2027-01-15T08:30:00+05:30",
    mapsQuery: "Vattappalai, Mullaitivu, Sri Lanka",
    dateTime: {
      ta: "15 ஜன 2027 · காலை 08:30",
      si: "15 ජන 2027 · පෙ.ව. 08:30",
      en: "15 Jan 2027 · 08:30 AM",
    },
    title: {
      ta: "முல்லைத்தீவு வற்றாப்பளை தைப்பொங்கல் சவாரி",
      si: "මුලතිව් වට්ටප්පලෙයි තෛපොංගල් සවාරි",
      en: "Mullaitivu Vattappalai Pongal Savari",
    },
    location: {
      ta: "வற்றாப்பளை சவாரி களம், முல்லைத்தீவு",
      si: "වට්ටප්පලෙයි ධාවන පිටිය, මුලතිව්",
      en: "Vattappalai Track, Mullaitivu",
    },
  },
  {
    id: "jaffna-mathagal-2027",
    image: "/images/district-jaffna.jpg",
    mapsQuery: "Mathagal, Jaffna, Sri Lanka",
    dateTime: {
      ta: "விரைவில் · திகதி அறிவிக்கப்படும்",
      si: "ළඟදීම · දිනය දැනුම් දෙනු ලැබේ",
      en: "Upcoming · Date TBA",
    },
    title: {
      ta: "மாதகல் கடற்கரை சவாரி",
      si: "මාතගල් වෙරළබඩ සවාරි",
      en: "Mathagal Coastal Savari",
    },
    location: {
      ta: "மாதகல் கடற்கரை மணல் களம், யாழ்ப்பாணம்",
      si: "මාතගල් වෙරළබඩ වැලි පථය, යාපනය",
      en: "Mathagal Coastal Sand Track, Jaffna",
    },
  },
  {
    id: "kilinochchi-kandavalai-2027",
    image: "/images/district-kilinochchi.jpg",
    mapsQuery: "Puliyampokkanai, Kilinochchi, Sri Lanka",
    dateTime: {
      ta: "விரைவில் · திகதி அறிவிக்கப்படும்",
      si: "ළඟදීම · දිනය දැනුම් දෙනු ලැබේ",
      en: "Upcoming · Date TBA",
    },
    title: {
      ta: "கண்டாவளை – புளியம்பொக்கணை சவாரி",
      si: "කණ්ඩාවලෙයි – පුලියම්පොක්කනෙයි සවාරි",
      en: "Kandavalai – Puliyampokkanai Savari",
    },
    location: {
      ta: "புளியம்பொக்கணை சவாரி மைதானம், கிளிநொச்சி",
      si: "පුලියම්පොක්කනෙයි ධාවන පිටිය, කිලිනොච්චි",
      en: "Puliyampokkanai Ground, Kilinochchi",
    },
  },
];

const LABELS = {
  ta: {
    badge: "சிறப்பு சவாரி",
    startsIn: "போட்டி தொடங்க",
    days: "நாள்",
    hours: "மணி",
    mins: "நிமி",
    secs: "விநா",
    details: "போட்டி விவரம்",
    maps: "வழி காட்டு (Maps)",
  },
  si: {
    badge: "විශේෂ තරඟය",
    startsIn: "තරඟය ආරම්භයට",
    days: "දින",
    hours: "පැය",
    mins: "මිනි",
    secs: "තත්",
    details: "තරඟ විස්තර",
    maps: "සිතියම (Maps)",
  },
  en: {
    badge: "Race Spotlight",
    startsIn: "Starts in",
    days: "DAYS",
    hours: "HOURS",
    mins: "MINS",
    secs: "SECS",
    details: "Race Details",
    maps: "Open Maps",
  },
};

interface TimeLeft {
  days: number;
  hours: number;
  mins: number;
  secs: number;
}

function calcTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

export function FeaturedMatchSection() {
  const { lang } = useLanguage();
  const l = LABELS[lang];
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const race = isMobile ? SPOTLIGHT_RACES[0] : SPOTLIGHT_RACES[index];

  // Auto-rotate every 6 seconds on desktop/web view only
  useEffect(() => {
    if (isMobile) return;
    const rotate = setInterval(() => {
      setIndex((prev) => (prev + 1) % SPOTLIGHT_RACES.length);
    }, 6000);
    return () => clearInterval(rotate);
  }, [isMobile]);

  // Update countdown only when the active race has a confirmed date
  useEffect(() => {
    if (!race.targetIso) {
      setTimeLeft(null);
      return;
    }
    setTimeLeft(calcTimeLeft(race.targetIso));
    const timer = setInterval(() => setTimeLeft(calcTimeLeft(race.targetIso!)), 1000);
    return () => clearInterval(timer);
  }, [race.targetIso]);

  const pad = (n: number) => String(n).padStart(2, "0");

  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + SPOTLIGHT_RACES.length) % SPOTLIGHT_RACES.length);
  const handleNext = () =>
    setIndex((prev) => (prev + 1) % SPOTLIGHT_RACES.length);

  return (
    <section className="w-full bg-ink">
      <FadeIn className="relative w-full bg-ink overflow-hidden lg:h-[420px]">
        {/* Background Photo: full-bleed on mobile, left ~52% on desktop */}
        <div className="absolute inset-0 lg:right-[46%]" aria-hidden="true">
          <Image
            key={race.id}
            src={race.image}
            alt={race.title[lang]}
            fill
            className="object-cover object-center transition-opacity duration-500"
          />
          {/* Mobile dark scrim (clean neutral tint) */}
          <div className="lg:hidden absolute inset-0 bg-black/62" />
        </div>

        {/* Desktop Badge (top-left on photo) */}
        <span className="hidden lg:inline-flex absolute top-5 left-6 z-20 items-center gap-1.5 bg-cream text-ink text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
          <TrackFlagIcon className="w-3.5 h-3.5 text-crimson" />
          {l.badge}
        </span>

        {/* Right Panel with clean Diagonal Slanted Cut on Desktop */}
        <div
          className="relative z-10 lg:ml-[44%] lg:w-[56%] p-5 sm:p-8 lg:py-10 lg:pr-14 lg:pl-28 flex flex-col justify-center text-white lg:h-[420px] lg:bg-gradient-to-br lg:from-[#0b4a1e] lg:via-[#102916] lg:to-ink lg:[clip-path:polygon(8%_0,100%_0,100%_100%,0%_100%)]"
        >
          <span className="lg:hidden inline-flex self-start items-center gap-1.5 bg-brass text-ink text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm mb-3">
            <TrackFlagIcon className="w-3 h-3" />
            {l.badge}
          </span>
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-brass-light text-xs font-bold uppercase tracking-wider">
              <CalendarScrollIcon className="w-4 h-4 shrink-0" />
              <span>{race.dateTime[lang]}</span>
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <span className="text-xs font-semibold text-parchment/75 tabular-nums">
                {pad(index + 1)} / {pad(SPOTLIGHT_RACES.length)}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous spotlight race"
                className="w-7 h-7 rounded-full border border-white/25 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer transition-colors"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next spotlight race"
                className="w-7 h-7 rounded-full bg-cream hover:bg-brass-light text-ink flex items-center justify-center font-bold cursor-pointer transition-colors"
              >
                ›
              </button>
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-2.5 min-h-[60px] sm:min-h-[72px]">
            {race.title[lang]}
          </h2>

          <div className="flex items-center gap-2 text-parchment/80 text-xs sm:text-sm mb-6">
            <MapPinLankaIcon className="w-4 h-4 text-brass shrink-0" />
            <span>{race.location[lang]}</span>
          </div>

          {/* Countdown Timer (only for confirmed date) or Upcoming Notice */}
          <div className="mb-6 min-h-[88px] flex flex-col justify-center">
            {race.targetIso ? (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-parchment/70 mb-2">
                  {l.startsIn}
                </p>
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {[
                    { val: timeLeft ? pad(timeLeft.days) : "--", label: l.days },
                    { val: timeLeft ? pad(timeLeft.hours) : "--", label: l.hours },
                    { val: timeLeft ? pad(timeLeft.mins) : "--", label: l.mins },
                    { val: timeLeft ? pad(timeLeft.secs) : "--", label: l.secs },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="bg-black/30 border border-white/15 rounded-sm py-2.5 sm:py-3 text-center"
                    >
                      <span className="block text-xl sm:text-2xl font-bold text-brass-light tabular-nums leading-none">
                        {unit.val}
                      </span>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-parchment/70 mt-1">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="bg-black/30 border border-brass/40 rounded-sm px-4 py-5 text-center">
                <span className="text-sm sm:text-base font-bold text-brass-light uppercase tracking-wider">
                  {lang === "ta"
                    ? "வரவிருக்கும் போட்டி · திகதி விரைவில்"
                    : lang === "si"
                    ? "ඉදිරි තරඟය · දිනය ළඟදීම"
                    : "Upcoming Race · Date Coming Soon"}
                </span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <Link
              href={`/races/${race.id}`}
              className="inline-flex items-center justify-center bg-brass hover:bg-brass-light text-ink text-xs sm:text-sm font-bold py-3 px-3 rounded-sm transition-colors text-center"
            >
              {l.details}
            </Link>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                race.mapsQuery
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs sm:text-sm font-semibold py-3 px-3 rounded-sm transition-colors text-center"
            >
              <MapPinLankaIcon className="w-4 h-4 shrink-0" />
              <span className="truncate">{l.maps}</span>
            </a>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
