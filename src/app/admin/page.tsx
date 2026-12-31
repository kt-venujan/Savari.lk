"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRaces } from "@/context/RacesContext";
import { ProvinceKey, RaceStatusKey } from "@/data/races";

interface OrganizerAccount {
  name: string;
  organizer: string;
  email: string;
  district: string;
}

const AUTH_STORAGE_KEY = "savari_organizer_auth_v1";

export default function AdminPage() {
  const {
    races,
    createRace,
    setRaceStatus,
    addTeam,
    updateTeamPoints,
    addRound,
    updateRound,
  } = useRaces();

  // Organizer Auth State
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [account, setAccount] = useState<OrganizerAccount | null>(null);
  const [authName, setAuthName] = useState("");
  const [authOrganizer, setAuthOrganizer] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authDistrict, setAuthDistrict] = useState("Jaffna");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) setAccount(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail.trim() || !authPassword.trim()) return;
    const nextAccount: OrganizerAccount = {
      name: authName.trim() || authEmail.split("@")[0],
      organizer:
        authOrganizer.trim() || `${authDistrict} Savari Racing Association`,
      email: authEmail.trim(),
      district: authDistrict,
    };
    setAccount(nextAccount);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextAccount));
    } catch {
      // ignore storage errors
    }
  };

  const handleSignOut = () => {
    setAccount(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  // Race Management State
  const [selectedRaceId, setSelectedRaceId] = useState(races[0]?.id ?? "");
  const activeRace = races.find((r) => r.id === selectedRaceId) ?? races[0];

  // Create Race form state
  const [titleEn, setTitleEn] = useState("");
  const [district, setDistrict] = useState("Jaffna");
  const [provinceKey, setProvinceKey] = useState<ProvinceKey>("northern");
  const [trackName, setTrackName] = useState("");
  const [dateLabel, setDateLabel] = useState("Today");

  // Add Team form state
  const [teamLabel, setTeamLabel] = useState("Team E");
  const [bullName, setBullName] = useState("");
  const [club, setClub] = useState("");

  // Add Round form state
  const [roundName, setRoundName] = useState("Round 4");
  const [matchup, setMatchup] = useState("Team A vs Team B");
  const [roundNote, setRoundNote] = useState("");

  const handleCreateRace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn.trim()) return;
    const newId = createRace({
      titleTa: titleEn.trim(),
      titleSi: titleEn.trim(),
      titleEn: titleEn.trim(),
      district,
      provinceKey,
      trackName: trackName.trim() || `${district} Track`,
      dateLabel,
      timeLabel: "08:00 AM – 04:00 PM",
      distance: "300m Sand Track",
      raceClass: "A-Class Open",
      statusKey: "live",
      organizer: account?.organizer || `${district} Savari Guild`,
    });
    setSelectedRaceId(newId);
    setTitleEn("");
    setTrackName("");
  };

  const handleAddTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRace || !teamLabel.trim() || !bullName.trim()) return;
    addTeam(activeRace.id, {
      label: teamLabel.trim(),
      bullName: bullName.trim(),
      club: club.trim() || account?.organizer || "Local Guild",
      played: 0,
      wins: 0,
      points: 0,
    });
    setBullName("");
    setClub("");
  };

  const handleAddRound = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRace || !roundName.trim() || !matchup.trim()) return;
    addRound(activeRace.id, {
      roundName: roundName.trim(),
      matchup: matchup.trim(),
      status: "Live",
      winner: "",
      note: roundNote.trim() || "Live now",
    });
    setRoundNote("");
  };

  // Sign In / Sign Up Modal Overlay (with background blurred)
  if (!account) {
    return (
      <div className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
        <div className="relative w-full max-w-md bg-cream border border-border-warm rounded-md p-6 sm:p-8 shadow-2xl">
          <Link
            href="/"
            aria-label="Close"
            className="absolute top-3.5 right-3.5 w-8 h-8 inline-flex items-center justify-center rounded-full text-ink-muted hover:bg-linen hover:text-ink transition-colors text-lg leading-none"
          >
            ×
          </Link>

          <div className="text-center mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-crimson mb-1">
              Organizer Admin Portal
            </p>
            <h1 className="text-2xl font-bold text-ink">
              {authMode === "signin"
                ? "Sign In as Organizer"
                : "Register Organizer Account"}
            </h1>
            <p className="text-xs text-ink-muted mt-1.5">
              Manage your association&apos;s races, teams, rounds, and live points table.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1 bg-linen p-1 rounded-sm mb-5">
            <button
              type="button"
              onClick={() => setAuthMode("signin")}
              className={`py-2 text-xs font-bold rounded-sm cursor-pointer transition-colors ${
                authMode === "signin"
                  ? "bg-white text-crimson shadow-xs"
                  : "text-ink-muted"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthMode("signup")}
              className={`py-2 text-xs font-bold rounded-sm cursor-pointer transition-colors ${
                authMode === "signup"
                  ? "bg-white text-crimson shadow-xs"
                  : "text-ink-muted"
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-3.5">
            {authMode === "signup" && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Admin Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="e.g. K. Senthil"
                    className="w-full bg-parchment border border-border-warm rounded-sm px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Organizer / Association Name
                  </label>
                  <input
                    type="text"
                    required
                    value={authOrganizer}
                    onChange={(e) => setAuthOrganizer(e.target.value)}
                    placeholder="e.g. Vadamarachchi Savari Guild"
                    className="w-full bg-parchment border border-border-warm rounded-sm px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    District
                  </label>
                  <select
                    value={authDistrict}
                    onChange={(e) => setAuthDistrict(e.target.value)}
                    className="w-full bg-parchment border border-border-warm rounded-sm px-3 py-2.5 text-sm"
                  >
                    <option>Jaffna</option>
                    <option>Mannar</option>
                    <option>Kilinochchi</option>
                    <option>Vavuniya</option>
                    <option>Mullaitivu</option>
                    <option>Puttalam</option>
                    <option>Gampaha</option>
                    <option>Kurunegala</option>
                    <option>Matara</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                Email or Mobile Number
              </label>
              <input
                type="text"
                required
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                placeholder="admin@savari.lk or 07X XXX XXXX"
                className="w-full bg-parchment border border-border-warm rounded-sm px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-parchment border border-border-warm rounded-sm px-3 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-crimson hover:bg-crimson-dark text-white font-bold text-sm py-3 rounded-sm cursor-pointer transition-colors mt-2"
            >
              {authMode === "signin"
                ? "Sign In to Organizer Console"
                : "Create Organizer Account"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-crimson">
            {account.organizer} · {account.district}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink">
            Manage Races, Teams, Rounds &amp; Points
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {activeRace && (
            <Link
              href={`/races/${activeRace.id}`}
              className="bg-crimson hover:bg-crimson-dark text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors"
            >
              View Live Page →
            </Link>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            className="bg-linen hover:bg-border-warm text-ink text-xs font-semibold px-3 py-2.5 rounded-sm border border-border-warm cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Create New Race */}
      <section className="bg-cream border border-border-warm rounded-sm p-5 sm:p-6">
        <h2 className="text-lg font-bold text-ink mb-4">Create New Race</h2>
        <form
          onSubmit={handleCreateRace}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
        >
          <input
            type="text"
            required
            placeholder="Race Title (e.g. Nallur Cup)"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            className="bg-parchment border border-border-warm rounded-sm px-3 py-2.5 text-sm lg:col-span-2"
          />
          <input
            type="text"
            placeholder="District (e.g. Jaffna)"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="bg-parchment border border-border-warm rounded-sm px-3 py-2.5 text-sm"
          />
          <select
            value={provinceKey}
            onChange={(e) => setProvinceKey(e.target.value as ProvinceKey)}
            className="bg-parchment border border-border-warm rounded-sm px-3 py-2.5 text-sm"
          >
            <option value="northern">Northern Province</option>
            <option value="north_western">North Western</option>
            <option value="western">Western</option>
            <option value="southern">Southern</option>
          </select>
          <button
            type="submit"
            className="bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm px-4 py-2.5 rounded-sm cursor-pointer"
          >
            + Create Race
          </button>
          <input
            type="text"
            placeholder="Track Name"
            value={trackName}
            onChange={(e) => setTrackName(e.target.value)}
            className="bg-parchment border border-border-warm rounded-sm px-3 py-2.5 text-sm lg:col-span-2"
          />
          <input
            type="text"
            placeholder="Date (e.g. Today, 31 Dec)"
            value={dateLabel}
            onChange={(e) => setDateLabel(e.target.value)}
            className="bg-parchment border border-border-warm rounded-sm px-3 py-2.5 text-sm"
          />
        </form>
      </section>

      {/* Select Race to Manage */}
      {activeRace && (
        <div className="space-y-6">
          <div className="bg-linen border border-border-warm rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-xs font-bold uppercase text-ink-muted">
                Active Race:
              </label>
              <select
                value={activeRace.id}
                onChange={(e) => setSelectedRaceId(e.target.value)}
                className="bg-white border border-border-warm rounded-sm px-3 py-2 text-sm font-semibold text-ink"
              >
                {races.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.titleEn} ({r.district})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              {(["live", "weekend", "upcoming"] as RaceStatusKey[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setRaceStatus(activeRace.id, st)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-sm border cursor-pointer capitalize ${
                    activeRace.statusKey === st
                      ? st === "live"
                        ? "bg-[#b82210] text-white border-[#b82210]"
                        : "bg-crimson text-white border-crimson"
                      : "bg-white text-ink-muted border-border-warm"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Teams & Points Manager */}
            <section className="bg-cream border border-border-warm rounded-sm p-5 space-y-4">
              <h3 className="text-lg font-bold text-ink">
                Teams &amp; Points (Team A, Team B...)
              </h3>

              <div className="space-y-2.5">
                {activeRace.teams.map((team) => (
                  <div
                    key={team.id}
                    className="flex flex-wrap items-center justify-between gap-2 bg-parchment border border-border-warm rounded-sm p-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-ink">
                        {team.label} — {team.bullName}
                      </p>
                      <p className="text-xs text-ink-muted">
                        P: {team.played} · W: {team.wins} ·{" "}
                        <span className="font-bold text-crimson">
                          Pts: {team.points}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateTeamPoints(activeRace.id, team.id, 3, true)
                        }
                        className="bg-crimson text-white text-xs font-bold px-2.5 py-1.5 rounded-sm cursor-pointer"
                      >
                        +3 Win
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateTeamPoints(activeRace.id, team.id, 1, false)
                        }
                        className="bg-brass text-ink text-xs font-bold px-2.5 py-1.5 rounded-sm cursor-pointer"
                      >
                        +1
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateTeamPoints(activeRace.id, team.id, -1, false)
                        }
                        className="bg-linen text-ink-muted border border-border-warm text-xs font-bold px-2.5 py-1.5 rounded-sm cursor-pointer"
                      >
                        -1
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleAddTeam}
                className="pt-3 border-t border-border-warm grid grid-cols-1 sm:grid-cols-3 gap-2"
              >
                <input
                  type="text"
                  placeholder="Label (Team E)"
                  value={teamLabel}
                  onChange={(e) => setTeamLabel(e.target.value)}
                  className="bg-parchment border border-border-warm rounded-sm px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  placeholder="Bull Name"
                  value={bullName}
                  onChange={(e) => setBullName(e.target.value)}
                  className="bg-parchment border border-border-warm rounded-sm px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="bg-ink text-white text-xs font-bold px-3 py-2 rounded-sm cursor-pointer"
                >
                  + Add Team
                </button>
              </form>
            </section>

            {/* Rounds Manager */}
            <section className="bg-cream border border-border-warm rounded-sm p-5 space-y-4">
              <h3 className="text-lg font-bold text-ink">
                Rounds &amp; Live Matchups
              </h3>

              <div className="space-y-2.5">
                {activeRace.rounds.map((rd) => (
                  <div
                    key={rd.id}
                    className="bg-parchment border border-border-warm rounded-sm p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-ink-muted uppercase">
                        {rd.roundName}: {rd.matchup}
                      </span>
                      <select
                        value={rd.status}
                        onChange={(e) =>
                          updateRound(activeRace.id, rd.id, {
                            status: e.target.value as "Scheduled" | "Live" | "Completed",
                          })
                        }
                        className="bg-white border border-border-warm rounded-sm px-2 py-1 text-xs font-semibold"
                      >
                        <option value="Scheduled">Scheduled</option>
                        <option value="Live">Live</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>

                    <input
                      type="text"
                      placeholder="Winner (e.g. Team A)"
                      value={rd.winner ?? ""}
                      onChange={(e) =>
                        updateRound(activeRace.id, rd.id, { winner: e.target.value })
                      }
                      className="w-full bg-white border border-border-warm rounded-sm px-2.5 py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleAddRound}
                className="pt-3 border-t border-border-warm grid grid-cols-1 sm:grid-cols-3 gap-2"
              >
                <input
                  type="text"
                  placeholder="Round (e.g. Round 4)"
                  value={roundName}
                  onChange={(e) => setRoundName(e.target.value)}
                  className="bg-parchment border border-border-warm rounded-sm px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="Matchup (Team A vs C)"
                  value={matchup}
                  onChange={(e) => setMatchup(e.target.value)}
                  className="bg-parchment border border-border-warm rounded-sm px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="bg-ink text-white text-xs font-bold px-3 py-2 rounded-sm cursor-pointer"
                >
                  + Add Round
                </button>
              </form>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
