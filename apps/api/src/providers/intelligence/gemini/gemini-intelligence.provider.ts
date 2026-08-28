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
import { GeminiClient } from "./gemini.client";

@Injectable()
export class GeminiIntelligenceProvider implements FootballIntelligenceProvider {
  constructor(private readonly gemini: GeminiClient) {}

  async analyzeAvailability(
    input: AvailabilityAnalysisInput
  ): Promise<AvailabilityAnalysis> {
    return this.gemini.generateStructuredContent<AvailabilityAnalysis>({
      systemInstruction: availabilitySystemPrompt,
      messages: [
        {
          role: "user",
          parts: [{ text: availabilityUserPrompt(input) }],
        },
      ],
    });
  }

  async analyzeExpectedLineup(
    input: ExpectedLineupInput
  ): Promise<ExpectedLineupAnalysis> {
    return this.gemini.generateStructuredContent<ExpectedLineupAnalysis>({
      systemInstruction: expectedLineupSystemPrompt,
      messages: [
        {
          role: "user",
          parts: [{ text: expectedLineupUserPrompt(input) }],
        },
      ],
    });
  }

  async analyzeMatchContext(
    input: MatchContextInput
  ): Promise<MatchContextAnalysis> {
    return this.gemini.generateStructuredContent<MatchContextAnalysis>({
      systemInstruction: matchContextSystemPrompt,
      messages: [
        {
          role: "user",
          parts: [{ text: matchContextUserPrompt(input) }],
        },
      ],
    });
  }
}
