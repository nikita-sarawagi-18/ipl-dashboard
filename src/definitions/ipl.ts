export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  color: string;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  date: string;
  time: string;
  venue: string;
  status: 'upcoming' | 'live' | 'completed';
  result?: string;
  liveScore?: {
    homeTeamScore: string;
    awayTeamScore: string;
    overs: string;
    currentInnings: string;
  };
}

export interface PointsTableEntry {
  position: number;
  team: Team;
  played: number;
  won: number;
  lost: number;
  tied: number;
  noResult: number;
  points: number;
  netRunRate: number;
  recent: string[]; // Last 5 matches: W, L, T, N
}

export interface PointsTable {
  entries: PointsTableEntry[];
  lastUpdated: string;
}

export interface IPLData {
  matches: Match[];
  pointsTable: PointsTable;
  liveMatch?: Match;
  upcomingMatches: Match[];
  lastUpdated: string;
}

export interface ScrapingResult {
  success: boolean;
  data?: IPLData;
  error?: string;
  timestamp: string;
}
