export interface FixtureQuery {
  leagueId?: number;
  season?: number;
  teamId?: number;
  from?: string;
  to?: string;
  status?: string;
}

export interface TeamStatsQuery {
  leagueId: number;
  season: number;
  teamId: number;
}

export interface PlayerStatsQuery {
  leagueId: number;
  season: number;
  teamId: number;
}

export interface InjuryQuery {
  leagueId: number;
  season: number;
  fixtureId?: number;
  teamId?: number;
}

export interface HeadToHeadQuery {
  teamAId: number;
  teamBId: number;
  last?: number;
}

export interface FixtureDto {
  providerId: string;
  competitionProviderId: string;
  seasonProviderId: string;
  homeTeamProviderId: string;
  awayTeamProviderId: string;
  kickoffAt: Date;
  venueId?: string;
  status: string;
  homeScore?: number;
  awayScore?: number;
}

export interface TeamStatsDto {
  teamProviderId: string;
  fixtureProviderId: string;
  stats: Record<string, unknown>;
}

export interface PlayerStatsDto {
  playerProviderId: string;
  teamProviderId: string;
  fixtureProviderId: string;
  stats: Record<string, unknown>;
}

export interface InjuryDto {
  teamProviderId: string;
  playerProviderId: string;
  playerName: string;
  status: string;
  reason?: string;
  reportedAt?: Date;
}

export interface LineupDto {
  teamProviderId: string;
  formation?: string;
  players: Array<{
    playerProviderId: string;
    playerName: string;
    position?: string;
    starting: boolean;
  }>;
}

export interface FootballDataProvider {
  getFixtures(params: FixtureQuery): Promise<FixtureDto[]>;
  getFixture(id: string): Promise<FixtureDto>;
  getTeamStatistics(params: TeamStatsQuery): Promise<TeamStatsDto>;
  getPlayerStatistics(params: PlayerStatsQuery): Promise<PlayerStatsDto[]>;
  getInjuries(params: InjuryQuery): Promise<InjuryDto[]>;
  getLineups(fixtureId: string): Promise<LineupDto[]>;
  getHeadToHead(params: HeadToHeadQuery): Promise<FixtureDto[]>;
}

export const FOOTBALL_DATA_PROVIDER = Symbol("FOOTBALL_DATA_PROVIDER");
