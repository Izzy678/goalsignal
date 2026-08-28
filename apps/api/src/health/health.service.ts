import { Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";
import { AppConfigService } from "../config/app-config.service";

@Injectable()
export class HealthService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly config: AppConfigService
  ) {}

  async check() {
    let database: "up" | "down" = "down";

    try {
      await this.dataSource.query("SELECT 1");
      database = "up";
    } catch {
      database = "down";
    }

    return {
      status: database === "up" ? "ok" : "degraded",
      service: "goalsignal-api",
      timestamp: new Date().toISOString(),
      checks: {
        database,
        apiFootballKey: this.config.hasApiFootballKey,
        intelligenceProvider: this.config.intelligenceProvider,
        geminiApiKey: this.config.hasGeminiApiKey,
        openAiApiKey: this.config.hasOpenAiApiKey,
        intelligenceReady: this.config.hasActiveIntelligenceKey,
      },
    };
  }
}
