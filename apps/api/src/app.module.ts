import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { validateEnv } from "./config/env.validation";
import { AppConfigModule } from "./config/app-config.module";
import { DatabaseModule } from "./database/database.module";
import { HealthModule } from "./health/health.module";
import { ProvidersModule } from "./providers/providers.module";
import { CompetitionsModule } from "./competitions/competitions.module";
import { SeasonsModule } from "./seasons/seasons.module";
import { TeamsModule } from "./teams/teams.module";
import { PlayersModule } from "./players/players.module";
import { FixturesModule } from "./fixtures/fixtures.module";
import { StatisticsModule } from "./statistics/statistics.module";
import { InjuriesModule } from "./injuries/injuries.module";
import { LineupsModule } from "./lineups/lineups.module";
import { SourcesModule } from "./sources/sources.module";
import { NewsModule } from "./news/news.module";
import { FeaturesModule } from "./features/features.module";
import { ModelsModule } from "./models/models.module";
import { PredictionsModule } from "./predictions/predictions.module";
import { EvaluationModule } from "./evaluation/evaluation.module";
import { IngestionModule } from "./ingestion/ingestion.module";
import { SchedulingModule } from "./scheduling/scheduling.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
      validate: validateEnv,
    }),
    AppConfigModule,
    DatabaseModule,
    ProvidersModule,
    HealthModule,
    CompetitionsModule,
    SeasonsModule,
    TeamsModule,
    PlayersModule,
    FixturesModule,
    StatisticsModule,
    InjuriesModule,
    LineupsModule,
    SourcesModule,
    NewsModule,
    FeaturesModule,
    ModelsModule,
    PredictionsModule,
    EvaluationModule,
    IngestionModule,
    SchedulingModule,
  ],
})
export class AppModule {}
