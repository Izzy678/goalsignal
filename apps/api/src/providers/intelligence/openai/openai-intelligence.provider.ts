import { Injectable } from "@nestjs/common";
import {
  AvailabilityAnalysis,
  AvailabilityAnalysisInput,
  ExpectedLineupAnalysis,
  ExpectedLineupInput,
  FootballIntelligenceProvider,
  MatchContextAnalysis,
  MatchContextInput,
} from "../intelligence-provider.interface";
import { OpenAiClient } from "./openai.client";

@Injectable()
export class OpenAiIntelligenceProvider implements FootballIntelligenceProvider {
  constructor(private readonly openAi: OpenAiClient) {}

  async analyzeAvailability(
    input: AvailabilityAnalysisInput
  ): Promise<AvailabilityAnalysis> {
    return this.openAi.createStructuredCompletion<AvailabilityAnalysis>({
      messages: [
        {
          role: "system",
          content:
            "You are a football availability analyst. Return JSON with homeTeam, awayTeam (arrays of player status), and summary.",
        },
        {
          role: "user",
          content: `Analyze availability for ${input.homeTeam} vs ${input.awayTeam} on ${input.kickoffAt}.`,
        },
      ],
    });
  }

  async analyzeExpectedLineup(
    input: ExpectedLineupInput
  ): Promise<ExpectedLineupAnalysis> {
    return this.openAi.createStructuredCompletion<ExpectedLineupAnalysis>({
      messages: [
        {
          role: "system",
          content:
            "You are a football lineup analyst. Return JSON with homeTeam and awayTeam expected lineups.",
        },
        {
          role: "user",
          content: `Predict expected lineups for ${input.homeTeam} vs ${input.awayTeam} on ${input.kickoffAt}.`,
        },
      ],
    });
  }

  async analyzeMatchContext(
    input: MatchContextInput
  ): Promise<MatchContextAnalysis> {
    return this.openAi.createStructuredCompletion<MatchContextAnalysis>({
      messages: [
        {
          role: "system",
          content:
            "You are a football context analyst. Return JSON with rotation risk, fixture congestion, and keyFactors.",
        },
        {
          role: "user",
          content: `Analyze match context for ${input.homeTeam} vs ${input.awayTeam} on ${input.kickoffAt}.`,
        },
      ],
    });
  }
}
