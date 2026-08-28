import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1746000000000 implements MigrationInterface {
  name = "InitialSchema1746000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

    await queryRunner.query(
      `CREATE TYPE "public"."fixtures_status_enum" AS ENUM('SCHEDULED', 'LIVE', 'FINISHED', 'POSTPONED', 'CANCELLED')`
    );
    await queryRunner.query(
      `CREATE TYPE "public"."fixtures_result_enum" AS ENUM('HOME', 'DRAW', 'AWAY')`
    );
    await queryRunner.query(
      `CREATE TYPE "public"."injuries_status_enum" AS ENUM('OUT', 'DOUBTFUL', 'QUESTIONABLE', 'AVAILABLE', 'SUSPENDED', 'UNKNOWN')`
    );
    await queryRunner.query(
      `CREATE TYPE "public"."lineups_type_enum" AS ENUM('EXPECTED', 'CONFIRMED')`
    );
    await queryRunner.query(
      `CREATE TYPE "public"."news_analyses_analysistype_enum" AS ENUM('AVAILABILITY', 'EXPECTED_LINEUP', 'TACTICAL', 'MANAGER_COMMENT', 'GENERAL_CONTEXT')`
    );
    await queryRunner.query(
      `CREATE TYPE "public"."model_versions_type_enum" AS ENUM('ELO', 'POISSON', 'DIXON_COLES', 'XGBOOST', 'ENSEMBLE')`
    );
    await queryRunner.query(
      `CREATE TYPE "public"."prediction_evaluations_actualresult_enum" AS ENUM('HOME', 'DRAW', 'AWAY')`
    );

    await queryRunner.query(`
      CREATE TABLE "competitions" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "providerId" character varying(64) NOT NULL,
        "name" character varying(255) NOT NULL,
        "country" character varying(128) NOT NULL,
        "type" character varying(64) NOT NULL,
        "active" boolean NOT NULL DEFAULT true,
        CONSTRAINT "PK_competitions" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_competitions_providerId" UNIQUE ("providerId")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "teams" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "providerId" character varying(64) NOT NULL,
        "name" character varying(255) NOT NULL,
        "shortName" character varying(64),
        "country" character varying(128),
        "logoUrl" character varying(512),
        "venueId" character varying(64),
        CONSTRAINT "PK_teams" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_teams_providerId" UNIQUE ("providerId")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "seasons" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "competitionId" uuid NOT NULL,
        "providerSeason" character varying(64) NOT NULL,
        "startDate" date NOT NULL,
        "endDate" date NOT NULL,
        "current" boolean NOT NULL DEFAULT false,
        CONSTRAINT "PK_seasons" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_seasons_providerSeason" UNIQUE ("providerSeason"),
        CONSTRAINT "FK_seasons_competition" FOREIGN KEY ("competitionId") REFERENCES "competitions"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "players" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "providerId" character varying(64) NOT NULL,
        "name" character varying(255) NOT NULL,
        "dateOfBirth" date,
        "nationality" character varying(128),
        "primaryPosition" character varying(64),
        "currentTeamId" uuid,
        CONSTRAINT "PK_players" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_players_providerId" UNIQUE ("providerId"),
        CONSTRAINT "FK_players_team" FOREIGN KEY ("currentTeamId") REFERENCES "teams"("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "fixtures" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "providerId" character varying(64) NOT NULL,
        "competitionId" uuid NOT NULL,
        "seasonId" uuid NOT NULL,
        "homeTeamId" uuid NOT NULL,
        "awayTeamId" uuid NOT NULL,
        "kickoffAt" TIMESTAMP WITH TIME ZONE NOT NULL,
        "venueId" character varying(64),
        "status" "public"."fixtures_status_enum" NOT NULL DEFAULT 'SCHEDULED',
        "homeScore" integer,
        "awayScore" integer,
        "result" "public"."fixtures_result_enum",
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_fixtures" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_fixtures_providerId" UNIQUE ("providerId"),
        CONSTRAINT "FK_fixtures_competition" FOREIGN KEY ("competitionId") REFERENCES "competitions"("id"),
        CONSTRAINT "FK_fixtures_season" FOREIGN KEY ("seasonId") REFERENCES "seasons"("id"),
        CONSTRAINT "FK_fixtures_home_team" FOREIGN KEY ("homeTeamId") REFERENCES "teams"("id"),
        CONSTRAINT "FK_fixtures_away_team" FOREIGN KEY ("awayTeamId") REFERENCES "teams"("id")
      )
    `);
    await queryRunner.query(
      `CREATE INDEX "IDX_fixtures_kickoffAt" ON "fixtures" ("kickoffAt")`
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_fixtures_status" ON "fixtures" ("status")`
    );

    await queryRunner.query(`
      CREATE TABLE "team_match_statistics" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "fixtureId" uuid NOT NULL,
        "teamId" uuid NOT NULL,
        "possession" double precision,
        "shots" integer,
        "shotsOnTarget" integer,
        "shotsInsideBox" integer,
        "corners" integer,
        "fouls" integer,
        "yellowCards" integer,
        "redCards" integer,
        "expectedGoals" double precision,
        "goals" integer,
        "providerPayload" jsonb,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_team_match_statistics" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_team_match_statistics_fixture_team" UNIQUE ("fixtureId", "teamId"),
        CONSTRAINT "FK_team_match_statistics_fixture" FOREIGN KEY ("fixtureId") REFERENCES "fixtures"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_team_match_statistics_team" FOREIGN KEY ("teamId") REFERENCES "teams"("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "player_match_statistics" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "fixtureId" uuid NOT NULL,
        "playerId" uuid NOT NULL,
        "teamId" uuid NOT NULL,
        "minutes" integer,
        "starter" boolean NOT NULL DEFAULT false,
        "rating" double precision,
        "goals" integer,
        "assists" integer,
        "shots" integer,
        "keyPasses" integer,
        "tackles" integer,
        "cards" integer,
        "expectedGoals" double precision,
        "expectedAssists" double precision,
        "providerPayload" jsonb,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_player_match_statistics" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_player_match_statistics_fixture_player" UNIQUE ("fixtureId", "playerId"),
        CONSTRAINT "FK_player_match_statistics_fixture" FOREIGN KEY ("fixtureId") REFERENCES "fixtures"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_player_match_statistics_player" FOREIGN KEY ("playerId") REFERENCES "players"("id"),
        CONSTRAINT "FK_player_match_statistics_team" FOREIGN KEY ("teamId") REFERENCES "teams"("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "injuries" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "fixtureId" uuid,
        "teamId" uuid NOT NULL,
        "playerId" uuid NOT NULL,
        "status" "public"."injuries_status_enum" NOT NULL DEFAULT 'UNKNOWN',
        "reason" character varying(512),
        "reportedAt" TIMESTAMP WITH TIME ZONE,
        "expectedReturnAt" TIMESTAMP WITH TIME ZONE,
        "sourceType" character varying(64),
        "sourceConfidence" double precision,
        "providerPayload" jsonb,
        CONSTRAINT "PK_injuries" PRIMARY KEY ("id"),
        CONSTRAINT "FK_injuries_fixture" FOREIGN KEY ("fixtureId") REFERENCES "fixtures"("id"),
        CONSTRAINT "FK_injuries_team" FOREIGN KEY ("teamId") REFERENCES "teams"("id"),
        CONSTRAINT "FK_injuries_player" FOREIGN KEY ("playerId") REFERENCES "players"("id")
      )
    `);
    await queryRunner.query(
      `CREATE INDEX "IDX_injuries_team_player" ON "injuries" ("teamId", "playerId")`
    );

    await queryRunner.query(`
      CREATE TABLE "lineups" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "fixtureId" uuid NOT NULL,
        "teamId" uuid NOT NULL,
        "type" "public"."lineups_type_enum" NOT NULL,
        "formation" character varying(32),
        "confidence" double precision,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_lineups" PRIMARY KEY ("id"),
        CONSTRAINT "FK_lineups_fixture" FOREIGN KEY ("fixtureId") REFERENCES "fixtures"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_lineups_team" FOREIGN KEY ("teamId") REFERENCES "teams"("id")
      )
    `);
    await queryRunner.query(
      `CREATE INDEX "IDX_lineups_fixture_team_type" ON "lineups" ("fixtureId", "teamId", "type")`
    );

    await queryRunner.query(`
      CREATE TABLE "lineup_players" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "lineupId" uuid NOT NULL,
        "playerId" uuid NOT NULL,
        "role" character varying(64),
        "position" character varying(32),
        "starterProbability" double precision,
        "starting" boolean NOT NULL DEFAULT false,
        CONSTRAINT "PK_lineup_players" PRIMARY KEY ("id"),
        CONSTRAINT "FK_lineup_players_lineup" FOREIGN KEY ("lineupId") REFERENCES "lineups"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_lineup_players_player" FOREIGN KEY ("playerId") REFERENCES "players"("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "news_sources" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "url" character varying(2048) NOT NULL,
        "publisher" character varying(255),
        "headline" character varying(1024),
        "publishedAt" TIMESTAMP WITH TIME ZONE,
        "retrievedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
        "sourceType" character varying(64),
        "reliabilityScore" double precision,
        "contentHash" character varying(128) NOT NULL,
        "rawContent" text,
        CONSTRAINT "PK_news_sources" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_news_sources_url" UNIQUE ("url")
      )
    `);
    await queryRunner.query(
      `CREATE INDEX "IDX_news_sources_contentHash" ON "news_sources" ("contentHash")`
    );

    await queryRunner.query(`
      CREATE TABLE "news_analyses" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "fixtureId" uuid NOT NULL,
        "sourceId" uuid NOT NULL,
        "analysisType" "public"."news_analyses_analysistype_enum" NOT NULL,
        "structuredPayload" jsonb NOT NULL,
        "model" character varying(128) NOT NULL,
        "promptVersion" character varying(64) NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_news_analyses" PRIMARY KEY ("id"),
        CONSTRAINT "FK_news_analyses_fixture" FOREIGN KEY ("fixtureId") REFERENCES "fixtures"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_news_analyses_source" FOREIGN KEY ("sourceId") REFERENCES "news_sources"("id")
      )
    `);
    await queryRunner.query(
      `CREATE INDEX "IDX_news_analyses_fixture_type" ON "news_analyses" ("fixtureId", "analysisType")`
    );

    await queryRunner.query(`
      CREATE TABLE "feature_snapshots" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "fixtureId" uuid NOT NULL,
        "generatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
        "featureVersion" character varying(64) NOT NULL,
        "features" jsonb NOT NULL,
        "inputDataCutoff" TIMESTAMP WITH TIME ZONE NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_feature_snapshots" PRIMARY KEY ("id"),
        CONSTRAINT "FK_feature_snapshots_fixture" FOREIGN KEY ("fixtureId") REFERENCES "fixtures"("id") ON DELETE CASCADE
      )
    `);
    await queryRunner.query(
      `CREATE INDEX "IDX_feature_snapshots_fixture_generated" ON "feature_snapshots" ("fixtureId", "generatedAt")`
    );

    await queryRunner.query(`
      CREATE TABLE "model_versions" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" character varying(128) NOT NULL,
        "type" "public"."model_versions_type_enum" NOT NULL,
        "version" character varying(32) NOT NULL,
        "config" jsonb NOT NULL DEFAULT '{}',
        "active" boolean NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_model_versions" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_model_versions_name" UNIQUE ("name")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "predictions" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "fixtureId" uuid NOT NULL,
        "modelVersionId" uuid NOT NULL,
        "featureSnapshotId" uuid NOT NULL,
        "generatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
        "predictionHorizonMinutes" integer NOT NULL,
        "homeProbability" double precision NOT NULL,
        "drawProbability" double precision NOT NULL,
        "awayProbability" double precision NOT NULL,
        "expectedHomeGoals" double precision,
        "expectedAwayGoals" double precision,
        "confidence" double precision,
        "metadata" jsonb NOT NULL DEFAULT '{}',
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_predictions" PRIMARY KEY ("id"),
        CONSTRAINT "FK_predictions_fixture" FOREIGN KEY ("fixtureId") REFERENCES "fixtures"("id"),
        CONSTRAINT "FK_predictions_model_version" FOREIGN KEY ("modelVersionId") REFERENCES "model_versions"("id"),
        CONSTRAINT "FK_predictions_feature_snapshot" FOREIGN KEY ("featureSnapshotId") REFERENCES "feature_snapshots"("id")
      )
    `);
    await queryRunner.query(
      `CREATE INDEX "IDX_predictions_fixture_generated" ON "predictions" ("fixtureId", "generatedAt")`
    );

    await queryRunner.query(`
      CREATE TABLE "prediction_evaluations" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "predictionId" uuid NOT NULL,
        "actualResult" "public"."prediction_evaluations_actualresult_enum" NOT NULL,
        "brierScore" double precision NOT NULL,
        "logLoss" double precision NOT NULL,
        "correctOutcome" boolean NOT NULL,
        "evaluatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
        CONSTRAINT "PK_prediction_evaluations" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_prediction_evaluations_prediction" UNIQUE ("predictionId"),
        CONSTRAINT "FK_prediction_evaluations_prediction" FOREIGN KEY ("predictionId") REFERENCES "predictions"("id") ON DELETE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "prediction_evaluations"`);
    await queryRunner.query(`DROP TABLE "predictions"`);
    await queryRunner.query(`DROP TABLE "model_versions"`);
    await queryRunner.query(`DROP TABLE "feature_snapshots"`);
    await queryRunner.query(`DROP TABLE "news_analyses"`);
    await queryRunner.query(`DROP TABLE "news_sources"`);
    await queryRunner.query(`DROP TABLE "lineup_players"`);
    await queryRunner.query(`DROP TABLE "lineups"`);
    await queryRunner.query(`DROP TABLE "injuries"`);
    await queryRunner.query(`DROP TABLE "player_match_statistics"`);
    await queryRunner.query(`DROP TABLE "team_match_statistics"`);
    await queryRunner.query(`DROP TABLE "fixtures"`);
    await queryRunner.query(`DROP TABLE "players"`);
    await queryRunner.query(`DROP TABLE "seasons"`);
    await queryRunner.query(`DROP TABLE "teams"`);
    await queryRunner.query(`DROP TABLE "competitions"`);
    await queryRunner.query(`DROP TYPE "public"."prediction_evaluations_actualresult_enum"`);
    await queryRunner.query(`DROP TYPE "public"."model_versions_type_enum"`);
    await queryRunner.query(`DROP TYPE "public"."news_analyses_analysistype_enum"`);
    await queryRunner.query(`DROP TYPE "public"."lineups_type_enum"`);
    await queryRunner.query(`DROP TYPE "public"."injuries_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."fixtures_result_enum"`);
    await queryRunner.query(`DROP TYPE "public"."fixtures_status_enum"`);
  }
}
