# GoalSignal

A football match prediction platform that combines structured match data, statistical models, and LLM-based news analysis to produce calibrated pre-match probabilities for home win, draw, and away win.

GoalSignal is built to be **measurable and reproducible**: every prediction is stored before kickoff, linked to the features and evidence used, and evaluated against the actual result.

## What it does

Traditional football models often miss late-breaking context — injuries, lineup changes, manager comments, fixture congestion. Pure LLM predictions are hard to calibrate and backtest.

GoalSignal takes a hybrid approach:

- **Statistical models** (Elo, Poisson, Dixon-Coles) produce the final probabilities
- **LLMs** extract structured signals from unstructured news and availability reports
- **API-Football** supplies fixtures, results, stats, injuries, and lineups

The MVP targets the **English Premier League** and outputs immutable prediction snapshots with model version, input-data cutoff, and evaluation metrics (Brier score, log loss).

## Architecture

```text
API-Football (structured data)          Gemini / OpenAI (news analysis)
              │                                      │
              └──────────────┬───────────────────────┘
                             ▼
                    NestJS API (feature engineering)
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
            Elo          Poisson      Dixon-Coles
              └──────────────┼──────────────┘
                             ▼
                    Immutable predictions
                             │
                             ▼
                       PostgreSQL
```

## Tech stack

| Layer | Stack |
|-------|-------|
| API | NestJS, TypeORM, PostgreSQL |
| Web | Next.js 16, React 19, Tailwind CSS v4 |
| Shared types | `@goalsignal/shared` (npm workspaces) |
| Football data | API-Football |
| Intelligence | Gemini (default) or OpenAI |
| Orchestration | npm workspaces + concurrently |

## Repository structure

```text
goalsignal/
├── apps/
│   ├── api/          # NestJS prediction pipeline & REST API
│   └── web/          # Next.js frontend (scaffolded)
├── packages/
│   └── shared/       # Shared TypeScript types
├── docs/
│   └── BACKEND_PLAN.md
├── PRD.md            # Full product requirements
└── docker-compose.yml
```

## Prerequisites

- Node.js 20+
- Docker (for local PostgreSQL)

## Getting started

```bash
npm install
npm run db:up
cp apps/api/.env.example apps/api/.env
npm run db:migrate
npm run db:seed
npm run dev
```

| Service | URL |
|---------|-----|
| Web | http://localhost:3000 |
| API health | http://localhost:3001/api/health |

## Environment variables

Copy `apps/api/.env.example` to `apps/api/.env` and fill in:

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `API_FOOTBALL_KEY` | For ingestion | API-Football API key |
| `GEMINI_API_KEY` | For LLM features | Google Gemini API key |
| `INTELLIGENCE_PROVIDER` | No | `gemini` (default) or `openai` |
| `GEMINI_MODEL` | No | Default: `gemini-3.5-flash-lite` |
| `OPENAI_API_KEY` | If using OpenAI | OpenAI API key |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start web + API concurrently |
| `npm run dev:api` | Start NestJS API only |
| `npm run dev:web` | Start Next.js only |
| `npm run build` | Build API and web |
| `npm run db:up` | Start Postgres via Docker |
| `npm run db:down` | Stop Postgres |
| `npm run db:migrate` | Run database migrations |
| `npm run db:seed` | Seed Premier League competition |

## Current status

**Done:** monorepo scaffold, database schema, provider abstractions (API-Football, Gemini/OpenAI), health check, migrations.

**In progress:** football data ingestion, feature engineering, prediction models, evaluation pipeline.

See [`docs/BACKEND_PLAN.md`](docs/BACKEND_PLAN.md) for the implementation roadmap and [`PRD.md`](PRD.md) for the full product specification.

## License

Private — not for public distribution.
