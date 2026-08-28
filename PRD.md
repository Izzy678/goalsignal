# Football Match Prediction Platform — PRD

## 1. Product Overview

### 1.1 Product Name
**Working title:** Football Prediction Engine

### 1.2 Purpose
Build a football match prediction platform that combines:

- structured football data,
- recent team and player performance,
- injuries and suspensions,
- expected and confirmed starting lineups,
- head-to-head context,
- schedule and rest context,
- current news and manager comments,
- LLM-based contextual analysis,
- statistical and machine-learning models,

to produce calibrated pre-match probabilities for:

- Home win
- Draw
- Away win

The system must store every prediction before kickoff so performance can be measured objectively over time.

### 1.3 Core Product Principle
LLMs are **analysis and extraction components**, not the sole prediction engine.

LLMs should transform unstructured football information into structured signals. Statistical and ML models should produce the final match probabilities.

---

# 2. Problem Statement

Football predictions are affected by information that may not be captured in standard historical datasets, including:

- late injuries,
- suspensions,
- expected lineup changes,
- manager comments,
- player availability,
- tactical changes,
- fixture congestion,
- travel and rest,
- current team form,
- opponent strength,
- lineup quality.

Traditional models often miss this context.

At the same time, pure LLM predictions are difficult to calibrate, reproduce, backtest, and trust.

The product should combine both approaches.

---

# 3. Product Goals

## 3.1 Primary Goals

The MVP must:

1. Ingest football fixture and historical match data.
2. Store historical and upcoming fixtures.
3. Calculate pre-match team-strength and form features.
4. Retrieve injury and player-availability information.
5. Search recent public information relevant to a fixture.
6. Convert unstructured news into structured match features.
7. Generate probabilistic match predictions.
8. Store prediction snapshots before kickoff.
9. Store final match results.
10. Evaluate model performance using objective metrics.
11. Support multiple model versions without overwriting historical predictions.
12. Provide an API that a frontend can consume later.

## 3.2 Secondary Goals

After the MVP:

- expected lineup modelling,
- confirmed-lineup repricing,
- tactical matchup analysis,
- fixture congestion analysis,
- weather features,
- odds benchmarking,
- multi-league support,
- multiple LLM analyst agents,
- automated prediction scheduling,
- dashboard and reporting,
- model comparison and experiment tracking.

---

# 4. Non-Goals for MVP

The MVP will **not** initially include:

- a complex web dashboard,
- mobile apps,
- betting execution,
- automated wager placement,
- dozens of football leagues,
- a custom vector database,
- Kafka,
- Temporal,
- Celery,
- a large multi-agent orchestration framework,
- deep neural networks,
- real-time in-play prediction,
- user accounts or billing,
- social-media sentiment as a major prediction feature.

The initial focus is a reliable and measurable pre-match prediction pipeline.

---

# 5. Initial Scope

## 5.1 Competition

Start with **one football league only**.

Recommended default:

**English Premier League**

Reasons:

- strong data availability,
- strong news coverage,
- frequent injury and lineup reporting,
- consistent competition structure,
- large enough historical dataset,
- easier debugging than multi-league support.

League support must still be represented generically in the database so additional leagues can be added later.

## 5.2 Prediction Markets

MVP supports:

- Home win probability
- Draw probability
- Away win probability

Optional derived outputs:

- expected home goals,
- expected away goals,
- most likely scorelines.

---

# 6. Technology Stack

## 6.1 Backend

- **Node.js**
- **TypeScript**
- **NestJS**
- **TypeORM**
- **PostgreSQL**
- `@nestjs/config`
- `@nestjs/schedule`
- `class-validator`
- `class-transformer`
- `axios` or NestJS `HttpModule`

## 6.2 ML / Statistical Layer

The primary application backend remains NestJS.

For initial statistical models, choose one of two approaches:

### Option A — TypeScript-first MVP
Implement:

- Elo
- Poisson
- Dixon-Coles

directly in TypeScript.

Advantages:

- simpler deployment,
- one runtime,
- lower operational complexity,
- easier integration with NestJS.

### Option B — Separate Python Model Service
Introduce Python later for:

- XGBoost,
- scikit-learn,
- heavier experimentation,
- notebooks,
- calibration tools.

NestJS communicates with the prediction service through HTTP or another internal API.

### Recommendation
Start with **Option A**.

Do not add a Python service until the model requirements justify the additional runtime and deployment complexity.

## 6.3 Frontend

Not required for initial backend milestone.

Possible later stack:

- Next.js
- React
- TypeScript

## 6.4 Database

Primary database:

**PostgreSQL**

Hosting options:

- Supabase
- Neon
- Railway
- Render
- managed PostgreSQL
- local Docker during development

---

# 7. External Services

## 7.1 Football Data Provider

### Primary MVP Provider
**API-Football**

Required data:

- competitions,
- teams,
- fixtures,
- historical results,
- standings,
- team statistics,
- player statistics,
- injuries,
- suspensions where available,
- starting lineups,
- head-to-head,
- match events,
- pre-match odds where available.

Environment variable:

```env
API_FOOTBALL_KEY=
```

### Alternative Provider
**Sportmonks**

Evaluate later if API-Football data quality is insufficient, especially for:

- expected lineups,
- richer xG,
- player availability,
- advanced statistics.

Do not integrate both providers initially unless there is a demonstrated data-quality need.

---

## 7.2 LLM Provider

### Primary
**OpenAI API**

Use cases:

- recent football news search,
- injury extraction,
- player availability extraction,
- expected lineup extraction,
- manager-comment analysis,
- tactical context,
- contradiction detection,
- source-quality reasoning.

Environment variable:

```env
OPENAI_API_KEY=
```

### Structured Output Requirement
LLM output must conform to defined schemas.

Do not rely on arbitrary prose output for prediction features.

Example:

```json
{
  "playerId": "provider-player-id",
  "playerName": "Example Player",
  "teamId": "provider-team-id",
  "status": "DOUBTFUL",
  "probabilityAvailable": 0.25,
  "expectedToStart": false,
  "sourceConfidence": 0.86,
  "importanceScore": 0.81,
  "reason": "Hamstring injury"
}
```

---

## 7.3 Optional Search Provider

Potential later provider:

**Tavily**

Use only if separating search from the LLM provider becomes beneficial.

Environment variable:

```env
TAVILY_API_KEY=
```

Not required for MVP.

---

## 7.4 Weather Provider

Potential later provider:

**Open-Meteo**

Possible features:

- temperature,
- wind,
- rain,
- snow,
- extreme weather.

Not required for MVP.

---

## 7.5 Odds Provider

Initially use any suitable odds available from the football-data provider.

A dedicated odds provider may later be used for:

- historical bookmaker odds,
- market-implied probabilities,
- benchmarking model performance.

Important:

Bookmaker odds should initially be used primarily as a **benchmark**, not as an input feature.

Otherwise the model may simply learn to reproduce market probabilities.

---

# 8. High-Level Architecture

```text
                         ┌───────────────────────┐
                         │   Upcoming Fixture    │
                         └───────────┬───────────┘
                                     │
                                     ▼
                         ┌───────────────────────┐
                         │      NestJS API       │
                         └───────────┬───────────┘
                                     │
             ┌───────────────────────┼───────────────────────┐
             │                       │                       │
             ▼                       ▼                       ▼
      Football Provider         OpenAI API             PostgreSQL
             │                       │                       │
             │                       │                       │
             ▼                       ▼                       │
       Structured Data       News / Context                 │
             │                       │                       │
             └──────────────┬────────┘                       │
                            ▼                                │
                    Feature Generation                      │
                            │                                │
                            ▼                                │
                  Prediction Services                       │
                ┌───────────┼───────────┐                    │
                │           │           │                    │
                ▼           ▼           ▼                    │
               Elo       Poisson    Dixon-Coles              │
                │           │           │                    │
                └───────────┴───────────┘                    │
                            │                                │
                            ▼                                │
                     Ensemble Result                         │
                            │                                │
                            └────────────────────────────────┘
```

---

# 9. Core Modules

Recommended NestJS modules:

```text
src/
├── app.module.ts
│
├── config/
│
├── database/
│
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
├── predictions/
├── models/
├── evaluation/
├── ingestion/
├── scheduling/
└── providers/
    ├── football/
    └── llm/
```

---

# 10. Provider Abstraction

Avoid coupling business logic directly to API-Football.

Define interfaces.

Example:

```ts
export interface FootballDataProvider {
  getFixtures(params: FixtureQuery): Promise<FixtureDto[]>;
  getFixture(id: string): Promise<FixtureDto>;
  getTeamStatistics(params: TeamStatsQuery): Promise<TeamStatsDto>;
  getPlayerStatistics(params: PlayerStatsQuery): Promise<PlayerStatsDto[]>;
  getInjuries(params: InjuryQuery): Promise<InjuryDto[]>;
  getLineups(fixtureId: string): Promise<LineupDto[]>;
  getHeadToHead(params: HeadToHeadQuery): Promise<FixtureDto[]>;
}
```

This enables future migration from API-Football to Sportmonks without rewriting the prediction layer.

Likewise:

```ts
export interface FootballIntelligenceProvider {
  analyzeAvailability(input: AvailabilityAnalysisInput):
    Promise<AvailabilityAnalysis>;

  analyzeExpectedLineup(input: ExpectedLineupInput):
    Promise<ExpectedLineupAnalysis>;

  analyzeMatchContext(input: MatchContextInput):
    Promise<MatchContextAnalysis>;
}
```

---

# 11. Core Database Entities

## 11.1 Competition

Fields:

- id
- providerId
- name
- country
- type
- active

---

## 11.2 Season

Fields:

- id
- competitionId
- providerSeason
- startDate
- endDate
- current

---

## 11.3 Team

Fields:

- id
- providerId
- name
- shortName
- country
- logoUrl
- venueId

---

## 11.4 Player

Fields:

- id
- providerId
- name
- dateOfBirth
- nationality
- primaryPosition
- currentTeamId

---

## 11.5 Fixture

Fields:

- id
- providerId
- competitionId
- seasonId
- homeTeamId
- awayTeamId
- kickoffAt
- venueId
- status
- homeScore
- awayScore
- result
- createdAt
- updatedAt

Fixture status examples:

- SCHEDULED
- LIVE
- FINISHED
- POSTPONED
- CANCELLED

---

## 11.6 TeamMatchStatistic

Fields may include:

- id
- fixtureId
- teamId
- possession
- shots
- shotsOnTarget
- shotsInsideBox
- corners
- fouls
- yellowCards
- redCards
- expectedGoals
- goals
- providerPayload
- createdAt

Store raw provider payload where reasonable so future feature engineering does not always require re-fetching external APIs.

---

## 11.7 PlayerMatchStatistic

Fields:

- id
- fixtureId
- playerId
- teamId
- minutes
- starter
- rating
- goals
- assists
- shots
- keyPasses
- tackles
- cards
- expectedGoals
- expectedAssists
- providerPayload

---

## 11.8 Injury

Fields:

- id
- fixtureId nullable
- teamId
- playerId
- status
- reason
- reportedAt
- expectedReturnAt nullable
- sourceType
- sourceConfidence
- providerPayload

Possible statuses:

- OUT
- DOUBTFUL
- QUESTIONABLE
- AVAILABLE
- SUSPENDED
- UNKNOWN

---

## 11.9 Lineup

Fields:

- id
- fixtureId
- teamId
- type
- formation
- confidence
- createdAt

Types:

- EXPECTED
- CONFIRMED

---

## 11.10 LineupPlayer

Fields:

- id
- lineupId
- playerId
- role
- position
- starterProbability
- starting

---

## 11.11 NewsSource

Fields:

- id
- url
- publisher
- headline
- publishedAt
- retrievedAt
- sourceType
- reliabilityScore
- contentHash
- rawContent nullable

Use `contentHash` to reduce duplicate evidence.

---

## 11.12 NewsAnalysis

Fields:

- id
- fixtureId
- sourceId
- analysisType
- structuredPayload
- model
- promptVersion
- createdAt

Analysis types:

- AVAILABILITY
- EXPECTED_LINEUP
- TACTICAL
- MANAGER_COMMENT
- GENERAL_CONTEXT

---

## 11.13 FeatureSnapshot

Fields:

- id
- fixtureId
- generatedAt
- featureVersion
- features JSONB
- inputDataCutoff
- createdAt

`inputDataCutoff` is important for preventing future-data leakage.

---

## 11.14 ModelVersion

Fields:

- id
- name
- type
- version
- config JSONB
- active
- createdAt

Types may include:

- ELO
- POISSON
- DIXON_COLES
- XGBOOST
- ENSEMBLE

---

## 11.15 Prediction

Fields:

- id
- fixtureId
- modelVersionId
- featureSnapshotId
- generatedAt
- predictionHorizonMinutes
- homeProbability
- drawProbability
- awayProbability
- expectedHomeGoals nullable
- expectedAwayGoals nullable
- confidence nullable
- metadata JSONB
- createdAt

Important:

**Predictions must be immutable.**

Never overwrite an older prediction.

---

## 11.16 PredictionEvaluation

Fields:

- id
- predictionId
- actualResult
- brierScore
- logLoss
- correctOutcome
- evaluatedAt

---

# 12. Prediction Horizons

The long-term system should support prediction snapshots at:

```text
T-48 hours
T-24 hours
T-6 hours
T-90 minutes
T-45 minutes
T-30 minutes
```

This allows measurement of how much late information improves the model.

For MVP, start with:

```text
T-24 hours
T-60 minutes
```

---

# 13. Feature Engineering

## 13.1 Team Strength

Examples:

- home Elo rating
- away Elo rating
- Elo difference
- league position
- opponent-adjusted team strength

---

## 13.2 Recent Form

Avoid using only:

```text
WWDWL
```

Use measurable performance.

Possible features:

- points last 5
- points last 10
- goals scored last 5
- goals conceded last 5
- xG last 5
- xGA last 5
- shots last 5
- shots on target last 5
- opponent-adjusted xG
- home-only form
- away-only form

---

## 13.3 Rest and Schedule

Features:

- days since previous match
- matches in last 7 days
- matches in last 14 days
- recent extra time
- travel burden later
- fixture congestion score

---

## 13.4 Player Availability

Suggested abstraction:

```text
AbsenceImpact =
PlayerImportance
× ProbabilityUnavailable
× ReplacementQualityDrop
× TacticalDependency
```

Store individual components, not only the final score.

---

## 13.5 Lineup Strength

Features may include:

- expected starting XI rating
- confirmed starting XI rating
- starting-XI continuity
- total player availability score
- bench quality
- key-player absences
- formation change
- lineup confidence

---

## 13.6 Head-to-Head

H2H should be collected but initially have low weight.

Use recency decay.

Example:

```text
Current season       1.00
Previous season      0.60
Two seasons ago      0.30
Three+ seasons ago   very low
```

Do not allow historical H2H to overpower current team strength or availability.

---

## 13.7 Home Advantage

Capture:

- league-level home advantage,
- team-specific home strength,
- away weakness,
- venue effects where meaningful.

---

## 13.8 News-Derived Context

Potential structured features:

- key player likely absent
- key player returning
- expected rotation
- goalkeeper change
- tactical formation change
- manager publicly confirming rotation
- major squad illness
- unusual travel issue
- morale event only if evidence is strong and measurable

---

# 14. LLM Analyst Design

Do not ask several agents the same generic question.

Use specialization.

## 14.1 Availability Analyst

Responsibilities:

- injury news,
- suspensions,
- illness,
- return-from-injury updates,
- training status,
- manager availability comments.

Output must be structured.

---

## 14.2 Expected Lineup Analyst

Responsibilities:

- collect predicted XI reports,
- identify consensus starters,
- identify disputed positions,
- estimate starting probability,
- identify expected formation.

---

## 14.3 Context Analyst

Responsibilities:

- fixture congestion,
- expected rotation,
- travel,
- manager priorities,
- tactical context,
- competition context.

---

## 14.4 Tactical Analyst — Later

Responsibilities:

- formation matchups,
- pressing weaknesses,
- transition exposure,
- set-piece mismatch,
- player-role mismatches.

This should not be an MVP blocker.

---

## 14.5 Critic / Evidence Reviewer — Later

The critic should not make its own match prediction.

Responsibilities:

- detect contradictory reports,
- identify duplicate sources,
- identify low-quality evidence,
- detect stale information,
- identify unsupported conclusions,
- score evidence quality.

---

# 15. Source Reliability

Suggested starting reliability model:

| Source | Base Reliability |
|---|---:|
| Official club statement | 1.00 |
| League / federation | 0.98 |
| Direct manager press conference | 0.95 |
| Highly trusted journalist | 0.90 |
| Major sports publication | 0.80 |
| Reliable local reporter | 0.80 |
| Aggregator | 0.50 |
| Anonymous/unverified social post | 0.20 |

The values are configuration, not immutable truth.

The system must allow reliability scoring to evolve.

---

# 16. News Search Strategy

Search should be fixture-specific and deterministic enough to audit.

For:

```text
Arsenal vs Liverpool
```

Availability searches could include:

```text
Arsenal injuries Liverpool
Arsenal suspensions Liverpool
Arsenal press conference Liverpool
Liverpool injuries Arsenal
Liverpool suspensions Arsenal
Liverpool press conference Arsenal
```

Expected lineup searches:

```text
Arsenal predicted lineup Liverpool
Arsenal expected XI Liverpool
Liverpool predicted lineup Arsenal
Liverpool expected XI Arsenal
```

Context searches:

```text
Arsenal Liverpool tactical preview
Arsenal fixture congestion
Liverpool fixture congestion
```

Store the query used for every search operation.

---

# 17. Model Design

## 17.1 Model 1 — Elo

Purpose:

- team strength baseline,
- opponent-adjusted historical strength.

Requirements:

- configurable K-factor,
- configurable home advantage,
- historical recalculation support.

---

## 17.2 Model 2 — Poisson

Estimate:

- expected home goals,
- expected away goals,
- scoreline probabilities,
- 1X2 probabilities.

---

## 17.3 Model 3 — Dixon-Coles

Use as an improved football-specific score model.

Benefits:

- better handling of low-scoring outcomes,
- useful football baseline,
- relatively interpretable.

---

## 17.4 Ensemble

Initial ensemble may combine:

- Elo probabilities
- Poisson/Dixon-Coles probabilities
- context adjustments

Do not create arbitrary weights permanently.

Weights must eventually be selected through backtesting.

---

## 17.5 XGBoost — Phase 2

Add only after:

- historical features exist,
- leakage controls exist,
- dataset is sufficiently large,
- baseline metrics have been established.

Potential inputs:

- Elo difference,
- recent form,
- xG,
- xGA,
- lineup strength,
- injury impact,
- rest,
- schedule congestion,
- home advantage,
- context features.

---

# 18. Prediction Output

Example:

```json
{
  "fixtureId": "uuid",
  "generatedAt": "2026-08-26T14:00:00Z",
  "predictionHorizonMinutes": 1440,
  "modelVersion": "ensemble-v1",
  "probabilities": {
    "home": 0.47,
    "draw": 0.29,
    "away": 0.24
  },
  "expectedGoals": {
    "home": 1.62,
    "away": 1.14
  },
  "confidence": 0.71,
  "keyFactors": [
    {
      "factor": "HOME_TEAM_STRENGTH",
      "direction": "HOME",
      "impact": 0.15
    },
    {
      "factor": "AWAY_KEY_PLAYER_ABSENCE",
      "direction": "HOME",
      "impact": 0.08
    }
  ]
}
```

Probabilities must sum to approximately `1.0`.

---

# 19. Evaluation Metrics

Accuracy alone is insufficient.

Required metrics:

## 19.1 Brier Score

Primary calibration metric for probabilistic outcomes.

---

## 19.2 Log Loss

Penalizes confident incorrect predictions.

---

## 19.3 Accuracy

Track whether highest-probability outcome was correct.

Useful but secondary.

---

## 19.4 Calibration

Group predictions by probability bands.

Example:

```text
Predictions between 70%-80%
Observed success rate: 74%
```

The closer these values are, the better calibrated the system.

---

## 19.5 Benchmark Comparison

Compare against:

- naive home advantage,
- league-table baseline,
- Elo,
- Poisson,
- bookmaker implied probabilities later.

---

# 20. Data Leakage Requirements

This is a critical system requirement.

For every prediction:

```text
Prediction generated at time T
```

only information available on or before `T` may be used.

Examples of prohibited leakage:

- using confirmed lineup for a T-24 prediction,
- using final match statistics,
- using an injury report published after kickoff,
- computing form using matches occurring after the target fixture,
- recalculating historical Elo using future results.

Every `FeatureSnapshot` must include:

```text
inputDataCutoff
```

Feature-generation queries must enforce that cutoff.

---

# 21. API Requirements

## 21.1 Fixtures

```http
GET /fixtures
GET /fixtures/:id
GET /fixtures/upcoming
```

Possible filters:

- competition
- season
- team
- start date
- end date
- status

---

## 21.2 Ingestion

Internal/admin endpoints:

```http
POST /ingestion/fixtures
POST /ingestion/historical
POST /ingestion/injuries
POST /ingestion/lineups
POST /ingestion/results
```

These should eventually be protected.

---

## 21.3 Predictions

```http
POST /predictions/fixtures/:fixtureId
GET /predictions/fixtures/:fixtureId
GET /predictions/:id
```

Possible request:

```json
{
  "modelVersion": "ensemble-v1",
  "forceRefreshNews": true
}
```

---

## 21.4 News Analysis

```http
POST /fixtures/:fixtureId/news/refresh
GET /fixtures/:fixtureId/news
GET /fixtures/:fixtureId/availability
GET /fixtures/:fixtureId/expected-lineups
```

---

## 21.5 Evaluation

```http
POST /evaluation/predictions/:predictionId
GET /evaluation/models/:modelVersion
GET /evaluation/summary
```

---

# 22. Scheduling

Use:

```text
@nestjs/schedule
```

for the MVP.

Suggested future jobs:

```text
daily fixture sync
historical result sync
injury refresh
news refresh
prediction generation
post-match evaluation
```

Long-term prediction schedule:

```text
T-48h
T-24h
T-6h
T-90m
T-45m
T-30m
```

MVP:

```text
T-24h
T-60m
```

Avoid introducing distributed queues until needed.

BullMQ/Redis may be added when:

- jobs become long-running,
- retries become important,
- ingestion grows,
- multiple workers are needed.

---

# 23. Caching and API Cost Control

External API costs and rate limits are a major operational concern.

Requirements:

- persist provider responses where useful,
- avoid refetching immutable historical data,
- track last synchronization time,
- cache team/player metadata,
- deduplicate news URLs,
- hash article content,
- prevent repeated LLM analysis of identical content,
- batch API requests where provider supports it.

Potential later Redis use:

- short-lived API cache,
- job queues,
- distributed locking.

Redis is not required on day one.

---

# 24. Observability

Minimum requirements:

- structured logs,
- external API error logging,
- prediction-generation duration,
- provider request counts,
- LLM request counts,
- ingestion results,
- model version in every prediction.

Recommended later:

- Sentry
- OpenTelemetry
- Grafana
- Prometheus

---

# 25. Security Requirements

## 25.1 Secrets

Never expose provider keys to frontend applications.

Environment variables:

```env
DATABASE_URL=
API_FOOTBALL_KEY=
OPENAI_API_KEY=

# Optional later
TAVILY_API_KEY=
ODDS_API_KEY=
SPORTMONKS_API_KEY=
```

`.env` must be excluded from Git.

---

## 25.2 External Content

Treat news content as untrusted input.

LLM prompts must not allow article text to override system behavior.

Sanitize and validate all structured model output.

---

## 25.3 Validation

Use NestJS validation:

```text
class-validator
class-transformer
ValidationPipe
```

Validate:

- provider payloads,
- API inputs,
- structured LLM responses,
- probabilities,
- dates,
- entity relationships.

---

# 26. Suggested Repository Structure

```text
football-predictor/
│
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   │
│   ├── config/
│   │
│   ├── common/
│   │   ├── enums/
│   │   ├── types/
│   │   ├── utils/
│   │   └── validators/
│   │
│   ├── database/
│   │   ├── migrations/
│   │   └── seeds/
│   │
│   ├── competitions/
│   ├── seasons/
│   ├── teams/
│   ├── players/
│   ├── fixtures/
│   ├── statistics/
│   ├── injuries/
│   ├── lineups/
│   ├── news/
│   ├── sources/
│   │
│   ├── providers/
│   │   ├── football/
│   │   │   ├── football-provider.interface.ts
│   │   │   └── api-football/
│   │   │
│   │   └── intelligence/
│   │       ├── intelligence-provider.interface.ts
│   │       └── openai/
│   │
│   ├── agents/
│   │   ├── availability/
│   │   ├── expected-lineup/
│   │   ├── context/
│   │   └── critic/
│   │
│   ├── features/
│   │   ├── elo/
│   │   ├── form/
│   │   ├── injuries/
│   │   ├── lineup/
│   │   ├── schedule/
│   │   └── feature-builder.service.ts
│   │
│   ├── models/
│   │   ├── model.interface.ts
│   │   ├── elo/
│   │   ├── poisson/
│   │   ├── dixon-coles/
│   │   └── ensemble/
│   │
│   ├── predictions/
│   ├── evaluation/
│   ├── ingestion/
│   └── scheduling/
│
├── test/
├── scripts/
├── docs/
│   └── PRD.md
│
├── docker-compose.yml
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

---

# 27. MVP Development Plan

## Milestone 1 — Project Foundation

### Deliverables

- NestJS project created.
- TypeORM configured.
- PostgreSQL configured.
- Config validation implemented.
- API-Football client implemented.
- OpenAI client implemented.
- migrations working.

### Acceptance Criteria

- Application starts successfully.
- Database migration runs successfully.
- Provider credentials load from environment variables.
- API health endpoint succeeds.

---

## Milestone 2 — Football Data Ingestion

### Deliverables

- competitions,
- seasons,
- teams,
- fixtures,
- results,
- team stats.

### Acceptance Criteria

Given a configured Premier League season:

- historical fixtures can be imported,
- duplicate fixtures are not created,
- fixture results can be updated,
- upcoming fixtures can be queried.

---

## Milestone 3 — Baseline Elo Model

### Deliverables

- Elo service,
- historical Elo calculation,
- configurable home advantage,
- unit tests.

### Acceptance Criteria

Given historical fixtures:

- team Elo ratings can be reconstructed chronologically,
- no future fixture data enters a historical rating,
- fixture probabilities can be generated.

---

## Milestone 4 — Poisson / Dixon-Coles Model

### Deliverables

- attack-strength calculation,
- defensive-strength calculation,
- expected goal calculation,
- scoreline probability matrix,
- 1X2 conversion.

### Acceptance Criteria

For an upcoming fixture:

- expected goals are produced,
- Home/Draw/Away probabilities sum to approximately 100%,
- no post-kickoff information is used.

---

## Milestone 5 — Prediction Persistence

### Deliverables

- ModelVersion entity,
- FeatureSnapshot entity,
- Prediction entity,
- prediction-generation endpoint.

### Acceptance Criteria

Calling:

```http
POST /predictions/fixtures/:fixtureId
```

creates an immutable prediction snapshot.

Running another prediction later creates another row rather than replacing the previous one.

---

## Milestone 6 — Injury and Availability Data

### Deliverables

- provider injury ingestion,
- Injury entity,
- simple absence-impact feature.

### Acceptance Criteria

Prediction features can distinguish between:

- full-strength squad,
- minor absence,
- high-impact player absence.

---

## Milestone 7 — News Intelligence

### Deliverables

- fixture news search,
- source persistence,
- availability analyst,
- structured LLM output,
- source reliability scoring.

### Acceptance Criteria

For a fixture, the system can:

1. find recent availability information,
2. store the source,
3. extract structured player status,
4. attach confidence,
5. use the information in a feature snapshot.

---

## Milestone 8 — Expected Lineup Intelligence

### Deliverables

- expected-lineup analyst,
- consensus building,
- starter probabilities,
- lineup-strength feature.

### Acceptance Criteria

Before official lineups:

- expected XI can be produced,
- uncertainty is stored,
- prediction can incorporate estimated lineup quality.

---

## Milestone 9 — Evaluation

### Deliverables

- post-match evaluation,
- Brier score,
- log loss,
- accuracy,
- model comparison.

### Acceptance Criteria

After a fixture finishes:

- prediction is associated with actual result,
- metrics are calculated automatically,
- performance can be queried by model version.

---

# 28. First-Day Build Target

The first development day should not attempt the entire platform.

Target:

```text
INPUT
Fixture ID

        ↓

API-Football

        ↓

Fixture
Recent results
Basic team statistics

        ↓

Elo + simple Poisson

        ↓

OUTPUT

Home: 43%
Draw: 29%
Away: 28%
```

Store the result in PostgreSQL.

If this works, the core pipeline exists.

---

# 29. First Vertical Slice

The first complete product slice should support:

```text
Manchester United vs Arsenal
```

or any upcoming fixture.

Flow:

1. Retrieve fixture.
2. Retrieve recent matches.
3. Calculate Elo.
4. Calculate Poisson/Dixon-Coles probabilities.
5. Retrieve injuries.
6. Search recent injury/news reports.
7. Extract structured availability signals.
8. Generate feature snapshot.
9. Generate final prediction.
10. Save prediction.
11. Return explanation.

Example:

```json
{
  "fixture": "Manchester United vs Arsenal",
  "home": 0.32,
  "draw": 0.27,
  "away": 0.41,
  "confidence": 0.72,
  "keyFactors": [
    "Arsenal have the stronger current Elo rating",
    "Manchester United have a high-impact defensive absence",
    "Arsenal expected starting XI is largely intact"
  ]
}
```

---

# 30. Model Experimentation Rules

Every significant model change must create a new `ModelVersion`.

Examples:

```text
elo-v1
poisson-v1
dixon-coles-v1
ensemble-v1
ensemble-v2
```

Do not silently alter a model that already produced stored predictions.

This ensures historical comparisons remain valid.

---

# 31. Product Risks

## 31.1 Data Quality

Risk:

Provider injury or lineup data may be incomplete.

Mitigation:

- provider abstraction,
- source provenance,
- LLM news enrichment,
- confidence values,
- later comparison against alternative providers.

---

## 31.2 LLM Hallucination

Risk:

An LLM may infer an injury, lineup, or tactical fact not present in evidence.

Mitigation:

- structured outputs,
- source URLs,
- citations in internal analysis,
- explicit confidence,
- critic layer later,
- reject unsupported extracted claims.

---

## 31.3 Source Duplication

Risk:

Multiple websites repeat the same original claim.

Mitigation:

- URL deduplication,
- content hashing,
- source lineage later,
- critic analysis.

---

## 31.4 Data Leakage

Risk:

Future information enters historical feature generation.

Impact:

Artificially excellent backtest results.

Mitigation:

- immutable feature snapshots,
- cutoff timestamps,
- chronological queries,
- automated leakage tests.

This is one of the highest-priority engineering risks.

---

## 31.5 API Cost Growth

Risk:

Repeated fixture searches and LLM calls become expensive.

Mitigation:

- caching,
- persisted news,
- hashing,
- model selection,
- targeted searches,
- avoid unnecessary multi-agent calls.

---

## 31.6 Overengineering

Risk:

Building many agents before proving predictive value.

Mitigation:

Every new agent or feature must show measurable improvement on:

- Brier score,
- log loss,
- calibration,
- or another agreed evaluation metric.

---

# 32. Success Criteria

The MVP is successful when:

1. Historical Premier League fixtures are stored.
2. Upcoming fixtures can be retrieved.
3. Elo predictions work.
4. Poisson/Dixon-Coles predictions work.
5. Injuries can modify feature snapshots.
6. Recent news can be transformed into structured availability data.
7. Predictions are stored before kickoff.
8. Results are ingested after fixtures.
9. Brier score and log loss are calculated.
10. Multiple model versions can be compared.
11. There is no known future-data leakage in backtesting.
12. The prediction pipeline is reproducible from stored evidence.

---

# 33. Decisions for MVP

The following decisions are fixed for the initial build unless evidence forces a change:

| Area | MVP Decision |
|---|---|
| Backend | NestJS |
| ORM | TypeORM |
| Database | PostgreSQL |
| Initial league | Premier League |
| Football API | API-Football |
| LLM | OpenAI |
| Search | OpenAI web search initially |
| Baseline models | Elo + Poisson/Dixon-Coles |
| Scheduling | `@nestjs/schedule` |
| Queue | None initially |
| Cache | Database first; Redis later |
| Frontend | Deferred |
| Vector DB | Not required |
| Python service | Deferred |
| H2H importance | Low |
| Odds | Benchmark first |
| Prediction storage | Immutable |
| Model versions | Required |
| Evaluation | Brier + Log Loss + Calibration + Accuracy |

---

# 34. Immediate Setup Checklist

- [ ] Create Git repository.
- [ ] Create NestJS application.
- [ ] Add TypeORM.
- [ ] Start PostgreSQL.
- [ ] Configure migrations.
- [ ] Create API-Football account.
- [ ] Add `API_FOOTBALL_KEY`.
- [ ] Create OpenAI API credentials.
- [ ] Add `OPENAI_API_KEY`.
- [ ] Create `.env.example`.
- [ ] Add `.env` to `.gitignore`.
- [ ] Implement health endpoint.
- [ ] Implement football provider interface.
- [ ] Implement API-Football adapter.
- [ ] Create Competition entity.
- [ ] Create Season entity.
- [ ] Create Team entity.
- [ ] Create Fixture entity.
- [ ] Import one Premier League season.
- [ ] Implement Elo service.
- [ ] Generate first fixture prediction.
- [ ] Persist first immutable prediction.

---

# 35. Definition of the MVP

The MVP is **not** defined as having a dashboard.

The MVP is complete when the backend can take an upcoming fixture and reproducibly return:

```text
Home probability
Draw probability
Away probability

Expected goals

Model version

Prediction timestamp

Input-data cutoff

Key structured factors

Evidence confidence
```

and later evaluate that prediction against the actual result.

That pipeline is the foundation on which the frontend, additional agents, richer ML models, additional leagues, notifications, and more advanced football intelligence can safely be built.
