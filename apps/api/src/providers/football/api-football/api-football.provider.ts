import { Injectable } from "@nestjs/common";
import { ApiFootballClient } from "./api-football.client";
import {
  FixtureDto,
  FixtureQuery,
  FootballDataProvider,
  HeadToHeadQuery,
  InjuryDto,
  InjuryQuery,
  LineupDto,
  PlayerStatsDto,
  PlayerStatsQuery,
  TeamStatsDto,
  TeamStatsQuery,
} from "../football-provider.interface";

interface ApiFootballFixture {
  fixture: {
    id: number;
    date: string;
    status: { short: string };
    venue?: { id?: number };
  };
  league: { id: number; season: number };
  teams: {
    home: { id: number };
    away: { id: number };
  };
  goals: { home: number | null; away: number | null };
}

@Injectable()
export class ApiFootballProvider implements FootballDataProvider {
  constructor(private readonly client: ApiFootballClient) {}

  async getFixtures(params: FixtureQuery): Promise<FixtureDto[]> {
    const response = await this.client.get<ApiFootballFixture[]>("/fixtures", {
      league: params.leagueId ?? 39,
      season: params.season ?? new Date().getFullYear(),
      team: params.teamId,
      from: params.from,
      to: params.to,
      status: params.status,
    });

    return response.response.map((item) => this.mapFixture(item));
  }

  async getFixture(id: string): Promise<FixtureDto> {
    const response = await this.client.get<ApiFootballFixture[]>("/fixtures", {
      id,
    });

    const fixture = response.response[0];
    if (!fixture) {
      throw new Error(`Fixture ${id} not found`);
    }

    return this.mapFixture(fixture);
  }

  async getTeamStatistics(params: TeamStatsQuery): Promise<TeamStatsDto> {
    const response = await this.client.get<Record<string, unknown>[]>(
      "/teams/statistics",
      {
        league: params.leagueId,
        season: params.season,
        team: params.teamId,
      }
    );

    return {
      teamProviderId: String(params.teamId),
      fixtureProviderId: "",
      stats: response.response as unknown as Record<string, unknown>,
    };
  }

  async getPlayerStatistics(
    params: PlayerStatsQuery
  ): Promise<PlayerStatsDto[]> {
    const response = await this.client.get<
      Array<{
        player: { id: number };
        statistics: Record<string, unknown>[];
      }>
    >("/players", {
      league: params.leagueId,
      season: params.season,
      team: params.teamId,
    });

    return response.response.map((item) => ({
      playerProviderId: String(item.player.id),
      teamProviderId: String(params.teamId),
      fixtureProviderId: "",
      stats: item.statistics[0] ?? {},
    }));
  }

  async getInjuries(params: InjuryQuery): Promise<InjuryDto[]> {
    const response = await this.client.get<
      Array<{
        team: { id: number };
        player: { id: number; name: string; reason?: string };
        fixture?: { id: number };
        type?: string;
      }>
    >("/injuries", {
      league: params.leagueId,
      season: params.season,
      fixture: params.fixtureId,
      team: params.teamId,
    });

    return response.response.map((item) => ({
      teamProviderId: String(item.team.id),
      playerProviderId: String(item.player.id),
      playerName: item.player.name,
      status: item.type ?? "UNKNOWN",
      reason: item.player.reason,
    }));
  }

  async getLineups(fixtureId: string): Promise<LineupDto[]> {
    const response = await this.client.get<
      Array<{
        team: { id: number };
        formation?: string;
        startXI: Array<{ player: { id: number; name: string; pos?: string } }>;
      }>
    >("/fixtures/lineups", { fixture: fixtureId });

    return response.response.map((item) => ({
      teamProviderId: String(item.team.id),
      formation: item.formation,
      players: item.startXI.map((entry) => ({
        playerProviderId: String(entry.player.id),
        playerName: entry.player.name,
        position: entry.player.pos,
        starting: true,
      })),
    }));
  }

  async getHeadToHead(params: HeadToHeadQuery): Promise<FixtureDto[]> {
    const response = await this.client.get<ApiFootballFixture[]>("/fixtures/headtohead", {
      h2h: `${params.teamAId}-${params.teamBId}`,
      last: params.last ?? 10,
    });

    return response.response.map((item) => this.mapFixture(item));
  }

  private mapFixture(item: ApiFootballFixture): FixtureDto {
    return {
      providerId: String(item.fixture.id),
      competitionProviderId: String(item.league.id),
      seasonProviderId: String(item.league.season),
      homeTeamProviderId: String(item.teams.home.id),
      awayTeamProviderId: String(item.teams.away.id),
      kickoffAt: new Date(item.fixture.date),
      venueId: item.fixture.venue?.id
        ? String(item.fixture.venue.id)
        : undefined,
      status: item.fixture.status.short,
      homeScore: item.goals.home ?? undefined,
      awayScore: item.goals.away ?? undefined,
    };
  }
}
