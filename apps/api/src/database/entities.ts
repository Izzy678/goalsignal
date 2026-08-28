import { Competition } from "../competitions/competition.entity";
import { Season } from "../seasons/season.entity";
import { Team } from "../teams/team.entity";
import { Player } from "../players/player.entity";
import { Fixture } from "../fixtures/fixture.entity";
import { TeamMatchStatistic } from "../statistics/team-match-statistic.entity";
import { PlayerMatchStatistic } from "../statistics/player-match-statistic.entity";
import { Injury } from "../injuries/injury.entity";
import { Lineup } from "../lineups/lineup.entity";
import { LineupPlayer } from "../lineups/lineup-player.entity";
import { NewsSource } from "../sources/news-source.entity";
import { NewsAnalysis } from "../news/news-analysis.entity";
import { FeatureSnapshot } from "../features/feature-snapshot.entity";
import { ModelVersion } from "../models/model-version.entity";
import { Prediction } from "../predictions/prediction.entity";
import { PredictionEvaluation } from "../evaluation/prediction-evaluation.entity";

export const entities = [
  Competition,
  Season,
  Team,
  Player,
  Fixture,
  TeamMatchStatistic,
  PlayerMatchStatistic,
  Injury,
  Lineup,
  LineupPlayer,
  NewsSource,
  NewsAnalysis,
  FeatureSnapshot,
  ModelVersion,
  Prediction,
  PredictionEvaluation,
];
