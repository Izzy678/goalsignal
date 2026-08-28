import { Provider } from "@nestjs/common";
import { AppConfigService } from "../../config/app-config.service";
import { FOOTBALL_INTELLIGENCE_PROVIDER } from "./intelligence-provider.interface";
import { GeminiIntelligenceProvider } from "./gemini/gemini-intelligence.provider";
import { OpenAiIntelligenceProvider } from "./openai/openai-intelligence.provider";

export const intelligenceProviderFactory: Provider = {
  provide: FOOTBALL_INTELLIGENCE_PROVIDER,
  useFactory: (
    config: AppConfigService,
    geminiProvider: GeminiIntelligenceProvider,
    openAiProvider: OpenAiIntelligenceProvider
  ) => {
    return config.intelligenceProvider === "openai"
      ? openAiProvider
      : geminiProvider;
  },
  inject: [
    AppConfigService,
    GeminiIntelligenceProvider,
    OpenAiIntelligenceProvider,
  ],
};
