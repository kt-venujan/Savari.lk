"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import {
  CURRENT_RACES,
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
  const t = TRANSLATIONS[lang];

  const [selectedProvince, setSelectedProvince] = useState<"all" | ProvinceKey>("all");
  const [selectedStatus, setSelectedStatus] = useState<"all" | RaceStatusKey>("all");

  const filteredRaces = CURRENT_RACES.filter((race) => {
    const matchesProvince =
      selectedProvince === "all" || race.provinceKey === selectedProvince;
    const matchesStatus =
      selectedStatus === "all" || race.statusKey === selectedStatus;
    return matchesProvince && matchesStatus;
  });

  return (
    <section id="races" className="py-12 sm:py-20 bg-parchment">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-6 sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-crimson mb-1.5">
            {t.races.eyebrow}
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-ink leading-tight">
            {t.races.title}
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-2.5 leading-relaxed">
            {t.races.subtitle}
          </p>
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
              return (
                <article
                  key={race.id}
                  className={`bg-cream border rounded-sm p-4 sm:p-6 flex flex-col justify-between transition-colors ${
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
                        {pickText(race.district, lang)} {t.races.districtSuffix}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl font-bold text-ink leading-snug">
                      {pickText(race.title, lang)}
                    </h3>

                    <div className="mt-3.5 space-y-2 text-xs sm:text-sm text-ink-muted">
                      <div className="flex items-start gap-2">
                        <MapPinLankaIcon className="w-4 h-4 text-brass shrink-0 mt-0.5" />
                        <span>{pickText(race.trackName, lang)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CalendarScrollIcon className="w-4 h-4 text-brass shrink-0" />
                        <span>
                          {pickText(race.dateLabel, lang)} · {race.timeLabel}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CartWheelIcon className="w-4 h-4 text-brass shrink-0 mt-0.5" />
                        <span>
                          {pickText(race.distance, lang)} · {pickText(race.raceClass, lang)}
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
                        {pickText(race.organizer, lang)}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-[11px] text-ink-muted">
                        {t.races.registered}
                      </span>
                      <span className="font-bold text-crimson">
                        {race.entriesCount} {t.races.bullsUnit}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <OrnamentalDivider className="mt-12 sm:mt-16" />
      </div>
    </section>
  );
}
