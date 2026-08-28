import { HttpModule } from "@nestjs/axios";
import { Module } from "@nestjs/common";
import { ApiFootballClient } from "./football/api-football/api-football.client";
import { ApiFootballProvider } from "./football/api-football/api-football.provider";
import { FOOTBALL_DATA_PROVIDER } from "./football/football-provider.interface";
import { OpenAiClient } from "./intelligence/openai/openai.client";
import { OpenAiIntelligenceProvider } from "./intelligence/openai/openai-intelligence.provider";
import { FOOTBALL_INTELLIGENCE_PROVIDER } from "./intelligence/intelligence-provider.interface";

@Module({
  imports: [HttpModule],
  providers: [
    ApiFootballClient,
    {
      provide: FOOTBALL_DATA_PROVIDER,
      useClass: ApiFootballProvider,
    },
    OpenAiClient,
    {
      provide: FOOTBALL_INTELLIGENCE_PROVIDER,
      useClass: OpenAiIntelligenceProvider,
    },
  ],
  exports: [FOOTBALL_DATA_PROVIDER, FOOTBALL_INTELLIGENCE_PROVIDER],
})
export class ProvidersModule {}
