"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useRaces } from "@/context/RacesContext";
import { TRANSLATIONS } from "@/data/translations";
import {
  PROVINCE_LABELS,
  STATUS_LABELS,
  ProvinceKey,
  RaceStatusKey,
  pickText,
} from "@/data/races";
import {
  MapPinLankaIcon,
  CalendarScrollIcon,
  CartWheelIcon,
  OrnamentalDivider,
} from "@/components/icons/TraditionalIcons";
import { FadeIn } from "@/components/layout/MotionWrapper";

const PROVINCE_KEYS: Array<"all" | ProvinceKey> = [
  "all",
  "northern",
  "north_western",
  "western",
  "southern",
];

const STATUS_KEYS: Array<"all" | RaceStatusKey> = [
  "all",
  "live",
  "weekend",
  "upcoming",
];

export function LiveRacesSection() {
  const { lang } = useLanguage();
  const { races } = useRaces();
  const t = TRANSLATIONS[lang];

  const [selectedProvince, setSelectedProvince] = useState<"all" | ProvinceKey>("all");
  const [selectedStatus, setSelectedStatus] = useState<"all" | RaceStatusKey>("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q !== null) setSearchTerm(q);
  }, []);

  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredRaces = races.filter((race) => {
    const matchesProvince =
      selectedProvince === "all" || race.provinceKey === selectedProvince;
    const matchesStatus =
      selectedStatus === "all" || race.statusKey === selectedStatus;
    const matchesSearch =
      !normalizedQuery ||
      race.titleEn.toLowerCase().includes(normalizedQuery) ||
      race.titleTa.toLowerCase().includes(normalizedQuery) ||
      race.titleSi.toLowerCase().includes(normalizedQuery) ||
      race.district.toLowerCase().includes(normalizedQuery) ||
      race.trackName.toLowerCase().includes(normalizedQuery);
    return matchesProvince && matchesStatus && matchesSearch;
  });

  return (
    <section id="races" className="py-12 sm:py-20 bg-parchment">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn className="max-w-2xl mb-6 sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#b82210] mb-1.5">
            {t.races.eyebrow}
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-ink leading-tight">
            {t.races.title}
          </h2>
          <p className="hidden sm:block text-sm sm:text-base text-ink-muted mt-2.5 leading-relaxed">
            {t.races.subtitle}
          </p>
        </FadeIn>

        {/* Search by Race Name or Location */}
        <div className="mb-4">
          <div className="relative">
            <svg
              className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                lang === "ta"
                  ? "இடத்தைத் தேடுக..."
                  : lang === "si"
                  ? "ස්ථානය සොයන්න..."
                  : "Search location..."
              }
              className="w-full bg-cream border border-border-warm rounded-sm pl-10 pr-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-crimson"
            />
          </div>
        </div>

        <div className="bg-cream border border-border-warm p-3.5 sm:p-5 rounded-sm mb-6 sm:mb-8 space-y-3 lg:space-y-0 lg:flex lg:items-center lg:justify-between lg:gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <span className="text-xs font-semibold text-ink-muted shrink-0">
              {t.races.provinceLabel}
            </span>
            {PROVINCE_KEYS.map((key) => {
              const active = selectedProvince === key;
              const label =
                key === "all" ? t.races.allIsland : pickText(PROVINCE_LABELS[key], lang);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedProvince(key)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-sm border transition-colors cursor-pointer shrink-0 min-h-[38px] ${
                    active
                      ? "bg-ink text-cream border-ink"
                      : "bg-parchment text-ink-muted border-border-warm hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 border-t border-border-warm/60 lg:pt-0 lg:border-t-0">
            <span className="text-xs font-semibold text-ink-muted shrink-0">
              {t.races.statusLabel}
            </span>
            {STATUS_KEYS.map((key) => {
              const active = selectedStatus === key;
              const label =
                key === "all" ? t.races.allStatus : pickText(STATUS_LABELS[key], lang);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedStatus(key)}
                  className={`px-3 py-2 text-xs font-semibold rounded-sm border transition-colors cursor-pointer shrink-0 min-h-[38px] ${
                    active
                      ? "bg-crimson text-cream border-crimson"
                      : "bg-parchment text-ink-muted border-border-warm hover:border-crimson/40 hover:text-crimson"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredRaces.length === 0 ? (
          <div className="bg-cream border border-border-warm p-8 sm:p-10 text-center rounded-sm">
            <p className="font-serif text-lg sm:text-xl text-ink mb-1">
              {t.races.emptyTitle}
            </p>
            <p className="text-sm text-ink-muted">{t.races.emptySub}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {filteredRaces.map((race) => {
              const isLive = race.statusKey === "live";
              const isNorthern = race.provinceKey === "northern";
              const title =
                lang === "ta"
                  ? race.titleTa
                  : lang === "si"
                  ? race.titleSi
                  : race.titleEn;
              return (
                <Link
                  key={race.id}
                  href={`/races/${race.id}`}
                  className={`group bg-cream border rounded-sm p-4 sm:p-6 flex flex-col justify-between transition-all hover:shadow-sm ${
                    isNorthern
                      ? "border-brass/70 hover:border-crimson"
                      : "border-border-warm hover:border-brass"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-sm border ${
                          isLive
                            ? "bg-[#b82210]/10 text-[#b82210] border-[#b82210]/30"
                            : race.statusKey === "weekend"
                            ? "bg-brass/15 text-ink border-brass/40"
                            : "bg-linen text-ink-muted border-border-warm"
                        }`}
                      >
                        {isLive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#b82210] animate-pulse" />
                        )}
                        {pickText(STATUS_LABELS[race.statusKey], lang)}
                      </span>
                      <span className="text-xs font-semibold text-ink-muted">
                        {race.district} {t.races.districtSuffix}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl font-bold text-ink leading-snug group-hover:text-crimson transition-colors">
                      {title}
                    </h3>

                    <div className="mt-3.5 space-y-2 text-xs sm:text-sm text-ink-muted">
                      <div className="flex items-start gap-2">
                        <MapPinLankaIcon className="w-4 h-4 text-brass shrink-0 mt-0.5" />
                        <span>{race.trackName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CalendarScrollIcon className="w-4 h-4 text-brass shrink-0" />
                        <span>
                          {race.dateLabel} · {race.timeLabel}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CartWheelIcon className="w-4 h-4 text-brass shrink-0 mt-0.5" />
                        <span>
                          {race.distance} · {race.raceClass}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-border-warm flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <span className="block text-[11px] text-ink-muted">
                        {t.races.organizer}
                      </span>
                      <span className="font-semibold text-ink block truncate">
                        {race.organizer}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block font-bold text-crimson group-hover:underline">
                        {lang === "ta"
                          ? "புள்ளிகள் & சுற்றுகள் →"
                          : lang === "si"
                          ? "ලකුණු සහ වට →"
                          : "Live Points & Rounds →"}
                      </span>
                      <span className="text-[11px] text-ink-muted">
                        {race.teams.length} Teams · {race.rounds.length} Rounds
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        <OrnamentalDivider className="mt-12 sm:mt-16" />
      </div>
    </section>
  );
}
