export interface AvailabilityAnalysisInput {
  fixtureId: string;
  homeTeam: string;
  awayTeam: string;
  kickoffAt: string;
}

export interface AvailabilityAnalysis {
  homeTeam: Array<{
    playerName: string;
    status: string;
    confidence: number;
    source?: string;
  }>;
  awayTeam: Array<{
    playerName: string;
    status: string;
    confidence: number;
    source?: string;
  }>;
  summary: string;
}

export interface ExpectedLineupInput {
  fixtureId: string;
  homeTeam: string;
  awayTeam: string;
  kickoffAt: string;
}

export interface ExpectedLineupAnalysis {
  homeTeam: {
    formation?: string;
    players: Array<{
      playerName: string;
      position?: string;
      starterProbability: number;
    }>;
  };
  awayTeam: {
    formation?: string;
    players: Array<{
      playerName: string;
      position?: string;
      starterProbability: number;
    }>;
  };
}

export interface MatchContextInput {
  fixtureId: string;
  homeTeam: string;
  awayTeam: string;
  kickoffAt: string;
}

export interface MatchContextAnalysis {
  homeRotationRisk: number;
  awayRotationRisk: number;
  homeFixtureCongestion: string;
  awayFixtureCongestion: string;
  keyFactors: string[];
}

export interface FootballIntelligenceProvider {
  analyzeAvailability(
    input: AvailabilityAnalysisInput
  ): Promise<AvailabilityAnalysis>;

  analyzeExpectedLineup(
    input: ExpectedLineupInput
  ): Promise<ExpectedLineupAnalysis>;

  analyzeMatchContext(input: MatchContextInput): Promise<MatchContextAnalysis>;
}

export const FOOTBALL_INTELLIGENCE_PROVIDER = Symbol(
  "FOOTBALL_INTELLIGENCE_PROVIDER"
);
