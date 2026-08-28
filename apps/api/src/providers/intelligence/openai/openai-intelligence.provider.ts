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
import {
  availabilitySystemPrompt,
  availabilityUserPrompt,
  expectedLineupSystemPrompt,
  expectedLineupUserPrompt,
  matchContextSystemPrompt,
  matchContextUserPrompt,
} from "../intelligence.prompts";
import { OpenAiClient } from "./openai.client";

@Injectable()
export class OpenAiIntelligenceProvider implements FootballIntelligenceProvider {
  constructor(private readonly openAi: OpenAiClient) {}

  async analyzeAvailability(
    input: AvailabilityAnalysisInput
  ): Promise<AvailabilityAnalysis> {
    return this.openAi.createStructuredCompletion<AvailabilityAnalysis>({
      messages: [
        { role: "system", content: availabilitySystemPrompt },
        { role: "user", content: availabilityUserPrompt(input) },
      ],
    });
  }

  async analyzeExpectedLineup(
    input: ExpectedLineupInput
  ): Promise<ExpectedLineupAnalysis> {
    return this.openAi.createStructuredCompletion<ExpectedLineupAnalysis>({
      messages: [
        { role: "system", content: expectedLineupSystemPrompt },
        { role: "user", content: expectedLineupUserPrompt(input) },
      ],
    });
  }

  async analyzeMatchContext(
    input: MatchContextInput
  ): Promise<MatchContextAnalysis> {
    return this.openAi.createStructuredCompletion<MatchContextAnalysis>({
      messages: [
        { role: "system", content: matchContextSystemPrompt },
        { role: "user", content: matchContextUserPrompt(input) },
      ],
    });
  }
}
