"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useRaces } from "@/context/RacesContext";
import { useLanguage } from "@/context/LanguageContext";
import { STATUS_LABELS, pickText } from "@/data/races";
import {
  MapPinLankaIcon,
  CalendarScrollIcon,
  CartWheelIcon,
} from "@/components/icons/TraditionalIcons";

export default function LiveRaceDetailPage() {
  const params = useParams();
  const raceId = typeof params.id === "string" ? params.id : "";
  const { races } = useRaces();
  const { lang } = useLanguage();

  const race = races.find((r) => r.id === raceId);

  if (!race) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-ink mb-2">Race not found</h1>
        <p className="text-sm text-ink-muted mb-6">
          This race may have been removed or the link is invalid.
        </p>
        <Link
          href="/races"
          className="inline-block bg-crimson text-white font-semibold px-5 py-2.5 rounded-sm text-sm"
        >
          Back to Races
        </Link>
      </div>
    );
  }

  const title =
    lang === "ta" ? race.titleTa : lang === "si" ? race.titleSi : race.titleEn;
  const isLive = race.statusKey === "live";

  // Sort teams automatically by points descending, then wins
  const sortedTeams = [...race.teams].sort(
    (a, b) => b.points - a.points || b.wins - a.wins
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Breadcrumb & Admin shortcut */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <Link
          href="/races"
          className="text-xs sm:text-sm font-semibold text-crimson hover:underline"
        >
          ← {lang === "ta" ? "பந்தயங்களுக்கு திரும்ப" : lang === "si" ? "තරඟ වෙත ආපසු" : "Back to Races"}
        </Link>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${race.trackName}, ${race.district}, Sri Lanka`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold bg-crimson hover:bg-crimson-dark text-white px-3.5 py-2 rounded-sm transition-colors"
        >
          <MapPinLankaIcon className="w-4 h-4 shrink-0" />
          <span>
            {lang === "ta"
              ? "இடத்தைப் பார்க்க (Maps)"
              : lang === "si"
              ? "ස්ථානය බලන්න (Maps)"
              : "Open in Google Maps"}
          </span>
        </a>
      </div>

      {/* Live Race Header Card */}
      <div className="bg-cream border border-border-warm rounded-sm p-5 sm:p-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-sm border ${
              isLive
                ? "bg-[#b82210]/10 text-[#b82210] border-[#b82210]/30"
                : race.statusKey === "weekend"
                ? "bg-brass/15 text-ink border-brass/40"
                : "bg-linen text-ink-muted border-border-warm"
            }`}
          >
            {isLive && (
              <span className="w-2 h-2 rounded-full bg-[#b82210] animate-pulse" />
            )}
            {pickText(STATUS_LABELS[race.statusKey], lang)}
          </span>
          <span className="text-xs font-semibold text-ink-muted">
            {race.district}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold text-ink leading-tight mb-4">
          {title}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-ink-muted pt-4 border-t border-border-warm">
          <div className="flex items-center gap-2">
            <MapPinLankaIcon className="w-4 h-4 text-brass shrink-0" />
            <span>{race.trackName}</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarScrollIcon className="w-4 h-4 text-brass shrink-0" />
            <span>
              {race.dateLabel} · {race.timeLabel}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <CartWheelIcon className="w-4 h-4 text-brass shrink-0" />
            <span>
              {race.distance} · {race.raceClass}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Points Table */}
        <section className="lg:col-span-7 bg-cream border border-border-warm rounded-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-border-warm flex items-center justify-between bg-linen/50">
            <h2 className="text-base sm:text-lg font-bold text-ink">
              {lang === "ta"
                ? "புள்ளிகள் பட்டியல் (Points Table)"
                : lang === "si"
                ? "ලකුණු වගුව (Points Table)"
                : "Live Points Table"}
            </h2>
            <span className="text-xs font-semibold text-crimson">
              {sortedTeams.length} Teams
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border-warm text-[11px] uppercase tracking-wider text-ink-muted bg-parchment">
                  <th className="py-3 px-4">#</th>
                  <th className="py-3 px-4">Team / Bull</th>
                  <th className="py-3 px-3 text-center">P</th>
                  <th className="py-3 px-3 text-center">W</th>
                  <th className="py-3 px-4 text-right">Pts</th>
                </tr>
              </thead>
              <tbody>
                {sortedTeams.map((team, index) => (
                  <tr
                    key={team.id}
                    className="border-b border-border-warm/60 last:border-b-0 hover:bg-parchment/70"
                  >
                    <td className="py-3.5 px-4 font-bold text-ink-muted">
                      {index + 1}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-ink block">
                        {team.label} — {team.bullName}
                      </span>
                      <span className="text-xs text-ink-muted">{team.club}</span>
                    </td>
                    <td className="py-3.5 px-3 text-center text-ink-muted">
                      {team.played}
                    </td>
                    <td className="py-3.5 px-3 text-center font-semibold text-emerald-ceylon">
                      {team.wins}
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-crimson text-base">
                      {team.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Live Rounds & Matchups */}
        <section className="lg:col-span-5 bg-cream border border-border-warm rounded-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-border-warm flex items-center justify-between bg-linen/50">
            <h2 className="text-base sm:text-lg font-bold text-ink">
              {lang === "ta"
                ? "சுற்றுகள் & நேரடி முடிவுகள்"
                : lang === "si"
                ? "වට සහ සජීවී ප්‍රතිඵල"
                : "Rounds & Live Updates"}
            </h2>
            <span className="text-xs font-semibold text-ink-muted">
              {race.rounds.length} Rounds
            </span>
          </div>

          <div className="p-4 space-y-3">
            {race.rounds.map((round) => {
              const roundLive = round.status === "Live";
              return (
                <div
                  key={round.id}
                  className={`p-4 rounded-sm border ${
                    roundLive
                      ? "bg-[#b82210]/5 border-[#b82210]/40"
                      : "bg-parchment border-border-warm"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                      {round.roundName}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-sm ${
                        roundLive
                          ? "bg-[#b82210] text-white"
                          : round.status === "Completed"
                          ? "bg-crimson/15 text-crimson"
                          : "bg-linen text-ink-muted"
                      }`}
                    >
                      {round.status}
                    </span>
                  </div>

                  <p className="font-bold text-ink text-sm sm:text-base">
                    {round.matchup}
                  </p>

                  {round.winner && (
                    <p className="text-xs font-bold text-crimson mt-1.5">
                      Winner: {round.winner}
                    </p>
                  )}
                  {round.note && (
                    <p className="text-xs text-ink-muted mt-1">{round.note}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Embedded YouTube Live Stream (shown for live races) */}
      {isLive && (
        <section className="mt-6 bg-cream border border-[#b82210]/40 rounded-sm overflow-hidden">
          <div className="px-5 py-3.5 border-b border-border-warm bg-[#b82210]/5 flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-ink flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#b82210] animate-pulse" />
              <span>
                {lang === "ta"
                  ? "நேரடி ஒளிபரப்பு (Live Stream)"
                  : lang === "si"
                  ? "සජීවී විකාශය (Live Stream)"
                  : "Live Stream"}
              </span>
            </h2>
            <span className="text-xs font-bold text-[#b82210] uppercase tracking-wider">
              YouTube Live
            </span>
          </div>
          <div className="relative aspect-video w-full bg-black">
            <iframe
              src="https://www.youtube.com/embed/6HvqOcz3gY8?rel=0"
              title={`${title} — Live Stream`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </section>
      )}
    </div>
  );
}
