"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  INITIAL_MANAGED_RACES,
  ManagedRace,
  RaceRound,
  TeamEntry,
} from "@/data/liveRacesStore";
import { RaceStatusKey } from "@/data/races";

interface RacesContextValue {
  races: ManagedRace[];
  createRace: (race: Omit<ManagedRace, "id" | "teams" | "rounds">) => string;
  setRaceStatus: (raceId: string, status: RaceStatusKey) => void;
  addTeam: (raceId: string, team: Omit<TeamEntry, "id">) => void;
  updateTeamPoints: (
    raceId: string,
    teamId: string,
    deltaPoints: number,
    isWin?: boolean
  ) => void;
  addRound: (raceId: string, round: Omit<RaceRound, "id">) => void;
  updateRound: (
    raceId: string,
    roundId: string,
    updates: Partial<RaceRound>
  ) => void;
}

const STORAGE_KEY = "savari_managed_races_v3";

const RacesContext = createContext<RacesContextValue | null>(null);

export function RacesProvider({ children }: { children: React.ReactNode }) {
  const [races, setRaces] = useState<ManagedRace[]>(INITIAL_MANAGED_RACES);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRaces(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persist = (next: ManagedRace[]) => {
    setRaces(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const createRace = (race: Omit<ManagedRace, "id" | "teams" | "rounds">) => {
    const id = `race-${Date.now()}`;
    const newRace: ManagedRace = {
      ...race,
      id,
      teams: [
        {
          id: `${id}-ta`,
          label: "Team A",
          bullName: "TBD Bull",
          club: race.organizer || "Local Guild",
          played: 0,
          wins: 0,
          points: 0,
        },
        {
          id: `${id}-tb`,
          label: "Team B",
          bullName: "TBD Bull",
          club: race.organizer || "Local Guild",
          played: 0,
          wins: 0,
          points: 0,
        },
      ],
      rounds: [
        {
          id: `${id}-r1`,
          roundName: "Round 1",
          matchup: "Team A vs Team B",
          status: "Scheduled",
          winner: "",
          note: "Scheduled",
        },
      ],
    };
    persist([newRace, ...races]);
    return id;
  };

  const setRaceStatus = (raceId: string, status: RaceStatusKey) => {
    persist(
      races.map((r) => (r.id === raceId ? { ...r, statusKey: status } : r))
    );
  };

  const addTeam = (raceId: string, team: Omit<TeamEntry, "id">) => {
    const teamId = `team-${Date.now()}`;
    persist(
      races.map((r) =>
        r.id === raceId ? { ...r, teams: [...r.teams, { ...team, id: teamId }] } : r
      )
    );
  };

  const updateTeamPoints = (
    raceId: string,
    teamId: string,
    deltaPoints: number,
    isWin = false
  ) => {
    persist(
      races.map((r) => {
        if (r.id !== raceId) return r;
        return {
          ...r,
          teams: r.teams.map((t) => {
            if (t.id !== teamId) return t;
            return {
              ...t,
              points: Math.max(0, t.points + deltaPoints),
              wins: isWin ? t.wins + 1 : t.wins,
              played: isWin || deltaPoints > 0 ? t.played + 1 : t.played,
            };
          }),
        };
      })
    );
  };

  const addRound = (raceId: string, round: Omit<RaceRound, "id">) => {
    const roundId = `round-${Date.now()}`;
    persist(
      races.map((r) =>
        r.id === raceId
          ? { ...r, rounds: [...r.rounds, { ...round, id: roundId }] }
          : r
      )
    );
  };

  const updateRound = (
    raceId: string,
    roundId: string,
    updates: Partial<RaceRound>
  ) => {
    persist(
      races.map((r) => {
        if (r.id !== raceId) return r;
        return {
          ...r,
          rounds: r.rounds.map((rd) =>
            rd.id === roundId ? { ...rd, ...updates } : rd
          ),
        };
      })
    );
  };

  return (
    <RacesContext.Provider
      value={{
        races,
        createRace,
        setRaceStatus,
        addTeam,
        updateTeamPoints,
        addRound,
        updateRound,
      }}
    >
      {children}
    </RacesContext.Provider>
  );
}

export function useRaces() {
  const ctx = useContext(RacesContext);
  if (!ctx) throw new Error("useRaces must be used inside RacesProvider");
  return ctx;
}
