import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { IntelligenceProviderName } from "./env.validation";

@Injectable()
export class AppConfigService {
  constructor(private readonly config: ConfigService) {}

  get databaseUrl(): string {
    return this.config.getOrThrow<string>("DATABASE_URL");
  }

  get port(): number {
    return this.config.get<number>("PORT", 3001);
  }

  get corsOrigin(): string {
    return this.config.get<string>("CORS_ORIGIN", "http://localhost:3000");
  }

  get webUrl(): string {
    return this.config.get<string>("WEB_URL", "http://localhost:3000");
  }

  get nodeEnv(): string {
    return this.config.get<string>("NODE_ENV", "development");
  }

  get apiFootballKey(): string | undefined {
    return this.config.get<string>("API_FOOTBALL_KEY");
  }

  get openAiApiKey(): string | undefined {
    return this.config.get<string>("OPENAI_API_KEY");
  }

  get geminiApiKey(): string | undefined {
    return this.config.get<string>("GEMINI_API_KEY");
  }

  get geminiModel(): string {
    return this.config.get<string>("GEMINI_MODEL", "gemini-3.5-flash-lite");
  }

  get intelligenceProvider(): IntelligenceProviderName {
    return this.config.get<IntelligenceProviderName>(
      "INTELLIGENCE_PROVIDER",
      "gemini"
    );
  }

  get hasApiFootballKey(): boolean {
    return Boolean(this.apiFootballKey);
  }

  get hasOpenAiApiKey(): boolean {
    return Boolean(this.openAiApiKey);
  }

  get hasGeminiApiKey(): boolean {
    return Boolean(this.geminiApiKey);
  }

  get hasActiveIntelligenceKey(): boolean {
    return this.intelligenceProvider === "openai"
      ? this.hasOpenAiApiKey
      : this.hasGeminiApiKey;
  }
}
