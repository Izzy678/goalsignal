# GoalSignal — Backend Implementation Plan

## Current state

NestJS API with health check, TypeORM + Postgres, no entities, no migrations, no providers, no business logic.

## Goal

Full pre-match prediction pipeline: ingest data → build features → run models → persist immutable predictions → evaluate results.

## Dependency map

```text
M1 Foundation
    ↓
M2 Data model
    ↓
M3 Ingestion
    ↓
M4 Features + Elo
    ↓
M5 Poisson / Dixon-Coles
    ↓
M6 Prediction persistence
    ↓
M7 Injuries
    ↓
M8 News intelligence (LLM)
    ↓
M9 Expected lineups (LLM)
    ↓
M10 Ensemble + explanations
    ↓
M11 Evaluation
    ↓
M12 Scheduling + ops
```

## Implementation chunks

| Chunk | Milestones | Outcome |
|-------|-----------|---------|
| **A** | M1 + M2 | Bootable API with full schema |
| **B** | M3 | Real football data in Postgres |
| **C** | M4 + M5 + M6 | Working prediction pipeline (core product) |
| **D** | M7 | Injury-aware predictions |
| **E** | M8 + M9 | LLM-powered context |
| **F** | M10 | Ensemble + explanations |
| **G** | M11 + M12 | Measurement + automation |

**Chunk C is the MVP.**

---

## Milestone 1 — Foundation & project structure

- [x] Validated env config
- [x] TypeORM migrations (no synchronize in dev)
- [x] Module skeleton
- [x] `FootballDataProvider` interface
- [x] `FootballIntelligenceProvider` interface
- [x] API-Football HTTP client
- [x] OpenAI client wrapper
- [x] Extended health check
- [x] Global exception filter

## Milestone 2 — Core data model

- [x] Enums
- [x] All PRD entities
- [x] Indexes and relationships
- [x] Initial migration
- [x] Premier League seed

## Milestone 3 — Football data ingestion

- [ ] API-Football adapter
- [ ] Ingestion service with dedup
- [ ] Sync: competition, season, teams, fixtures, results, stats
- [ ] `POST /ingestion/*` endpoints
- [ ] `GET /fixtures*` endpoints

## Milestone 4 — Feature engineering + Elo

- [ ] `FeatureBuilderService` with `inputDataCutoff`
- [ ] Elo model (chronological, no leakage)
- [ ] Form, rest, home advantage, H2H features
- [ ] `FeatureSnapshot` creation

## Milestone 5 — Poisson & Dixon-Coles

- [ ] Attack/defense strength
- [ ] Scoreline matrix → 1X2
- [ ] Dixon-Coles adjustment
- [ ] `ModelVersion` registry
- [ ] `PredictionModel` interface

## Milestone 6 — Prediction persistence & API

- [ ] `PredictionService` (immutable writes)
- [ ] `POST /predictions/fixtures/:fixtureId`
- [ ] `GET /predictions/fixtures/:fixtureId`
- [ ] Full pipeline: fixture → probabilities → stored

## Milestone 7 — Injury & availability

- [ ] Injury sync
- [ ] Absence-impact feature
- [ ] `GET /fixtures/:fixtureId/availability`

## Milestone 8 — News intelligence (LLM)

- [ ] Fixture-specific search
- [ ] Availability + context analysts
- [ ] `NewsSource` / `NewsAnalysis` persistence
- [ ] Source reliability scoring
- [ ] Content hash dedup

## Milestone 9 — Expected lineup intelligence (LLM)

- [ ] Expected lineup analyst
- [ ] Lineup strength feature
- [ ] Confirmed lineup ingestion

## Milestone 10 — Ensemble & explanations

- [ ] Weighted ensemble
- [ ] `keyFactors` + `confidence` generation

## Milestone 11 — Evaluation

- [ ] Brier score, log loss, accuracy, calibration
- [ ] Auto-evaluate on fixture finish
- [ ] `GET /evaluation/*`

## Milestone 12 — Scheduling & operations

- [ ] `@nestjs/schedule` jobs
- [ ] Fixture sync, injury refresh, auto-predictions, evaluation
- [ ] Admin API key middleware

---

## Module map

```text
apps/api/src/
├── config/
├── common/
├── database/
├── providers/
│   ├── football/
│   └── intelligence/
├── competitions/
├── teams/
├── players/
├── fixtures/
├── statistics/
├── injuries/
├── lineups/
├── news/
├── sources/
├── features/
├── models/
├── predictions/
├── evaluation/
├── ingestion/
└── scheduling/
```

## Deferred (per PRD)

Python service, Redis/BullMQ, vector DB, user auth, multi-league ingestion, tactical/critic agents, XGBoost, odds benchmarking, weather.
