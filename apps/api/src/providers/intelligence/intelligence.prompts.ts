import {
  AvailabilityAnalysisInput,
  ExpectedLineupInput,
  MatchContextInput,
} from "./intelligence-provider.interface";

export const availabilitySystemPrompt =
  "You are a football availability analyst. Return JSON with homeTeam, awayTeam (arrays of player status objects with playerName, status, confidence, and optional source), and summary.";

export const expectedLineupSystemPrompt =
  "You are a football lineup analyst. Return JSON with homeTeam and awayTeam objects, each containing optional formation and a players array with playerName, optional position, and starterProbability.";

export const matchContextSystemPrompt =
  "You are a football context analyst. Return JSON with homeRotationRisk, awayRotationRisk, homeFixtureCongestion, awayFixtureCongestion (strings), and keyFactors (string array).";

export function availabilityUserPrompt(input: AvailabilityAnalysisInput) {
  return `Analyze availability for ${input.homeTeam} vs ${input.awayTeam} on ${input.kickoffAt}.`;
}

export function expectedLineupUserPrompt(input: ExpectedLineupInput) {
  return `Predict expected lineups for ${input.homeTeam} vs ${input.awayTeam} on ${input.kickoffAt}.`;
}

export function matchContextUserPrompt(input: MatchContextInput) {
  return `Analyze match context for ${input.homeTeam} vs ${input.awayTeam} on ${input.kickoffAt}.`;
}
