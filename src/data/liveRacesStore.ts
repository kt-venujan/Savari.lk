import { CURRENT_RACES, ProvinceKey, RaceStatusKey } from "@/data/races";

export interface TeamEntry {
  id: string;
  label: string; // e.g. "Team A", "Team B"
  bullName: string;
  club: string;
  played: number;
  wins: number;
  points: number;
  bestTime?: string;
}

export interface RaceRound {
  id: string;
  roundName: string; // e.g. "Round 1", "Quarterfinal", "Final"
  matchup: string; // e.g. "Team A vs Team B"
  status: "Scheduled" | "Live" | "Completed";
  winner?: string;
  note?: string;
}

export interface ManagedRace {
  id: string;
  titleTa: string;
  titleSi: string;
  titleEn: string;
  district: string;
  provinceKey: ProvinceKey;
  trackName: string;
  dateLabel: string;
  timeLabel: string;
  distance: string;
  raceClass: string;
  statusKey: RaceStatusKey;
  organizer: string;
  teams: TeamEntry[];
  rounds: RaceRound[];
}

export const INITIAL_MANAGED_RACES: ManagedRace[] = CURRENT_RACES.map((r, idx) => ({
  id: r.id,
  titleTa: r.title.ta,
  titleSi: r.title.si,
  titleEn: r.title.en,
  district: r.district.en,
  provinceKey: r.provinceKey,
  trackName: r.trackName.en,
  dateLabel: r.dateLabel.en,
  timeLabel: r.timeLabel,
  distance: r.distance.en,
  raceClass: r.raceClass.en,
  statusKey: r.statusKey,
  organizer: r.organizer.en,
  teams:
    idx === 0
      ? [
          {
            id: "t-a",
            label: "Team A",
            bullName: "Vadamarachchi Vellai Raja",
            club: "Point Pedro Guild",
            played: 3,
            wins: 3,
            points: 9,
            bestTime: "34.2s",
          },
          {
            id: "t-b",
            label: "Team B",
            bullName: "Karaveddy Kaalai",
            club: "Karaveddy Riders",
            played: 3,
            wins: 2,
            points: 6,
            bestTime: "35.1s",
          },
          {
            id: "t-c",
            label: "Team C",
            bullName: "Thondaimanaru Sudda",
            club: "Lagoon Club",
            played: 3,
            wins: 1,
            points: 3,
            bestTime: "36.4s",
          },
          {
            id: "t-d",
            label: "Team D",
            bullName: "Valvettithurai Veeran",
            club: "Coastal Stables",
            played: 3,
            wins: 0,
            points: 1,
            bestTime: "37.0s",
          },
        ]
      : [
          {
            id: `${r.id}-ta`,
            label: "Team A",
            bullName: "Chavakachcheri Raja",
            club: "Thenmarachchi Stable",
            played: 2,
            wins: 2,
            points: 6,
            bestTime: "33.9s",
          },
          {
            id: `${r.id}-tb`,
            label: "Team B",
            bullName: "Mannar Sengkalai",
            club: "Pesalai Union",
            played: 2,
            wins: 1,
            points: 3,
            bestTime: "34.8s",
          },
        ],
  rounds:
    idx === 0
      ? [
          {
            id: "r-1",
            roundName: "Round 1",
            matchup: "Team A vs Team D",
            status: "Completed",
            winner: "Team A",
            note: "Won by 2 lengths · 34.2s",
          },
          {
            id: "r-2",
            roundName: "Round 2",
            matchup: "Team B vs Team C",
            status: "Completed",
            winner: "Team B",
            note: "Close finish · 35.1s",
          },
          {
            id: "r-3",
            roundName: "Final",
            matchup: "Team A vs Team B",
            status: "Live",
            winner: "",
            note: "On the starting line now",
          },
        ]
      : [
          {
            id: `${r.id}-r1`,
            roundName: "Round 1",
            matchup: "Team A vs Team B",
            status: r.statusKey === "live" ? "Live" : "Scheduled",
            winner: "",
            note: r.statusKey === "live" ? "First heat underway" : "Awaiting race start",
          },
        ],
}));
