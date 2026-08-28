import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { FixtureStatus, MatchResult } from "../common/enums";
import { Competition } from "../competitions/competition.entity";
import { Injury } from "../injuries/injury.entity";
import { Lineup } from "../lineups/lineup.entity";
import { NewsAnalysis } from "../news/news-analysis.entity";
import { FeatureSnapshot } from "../features/feature-snapshot.entity";
import { Prediction } from "../predictions/prediction.entity";
import { Season } from "../seasons/season.entity";
import { TeamMatchStatistic } from "../statistics/team-match-statistic.entity";
import { PlayerMatchStatistic } from "../statistics/player-match-statistic.entity";
import { Team } from "../teams/team.entity";

@Entity("fixtures")
@Index(["kickoffAt"])
@Index(["status"])
export class Fixture {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Index({ unique: true })
  @Column({ type: "varchar", length: 64 })
  providerId!: string;

  @Column({ type: "uuid" })
  competitionId!: string;

  @ManyToOne(() => Competition)
  @JoinColumn({ name: "competitionId" })
  competition!: Competition;

  @Column({ type: "uuid" })
  seasonId!: string;

  @ManyToOne(() => Season, (season) => season.fixtures)
  @JoinColumn({ name: "seasonId" })
  season!: Season;

  @Column({ type: "uuid" })
  homeTeamId!: string;

  @ManyToOne(() => Team, (team) => team.homeFixtures)
  @JoinColumn({ name: "homeTeamId" })
  homeTeam!: Team;

  @Column({ type: "uuid" })
  awayTeamId!: string;

  @ManyToOne(() => Team, (team) => team.awayFixtures)
  @JoinColumn({ name: "awayTeamId" })
  awayTeam!: Team;

  @Column({ type: "timestamptz" })
  kickoffAt!: Date;

  @Column({ type: "varchar", length: 64, nullable: true })
  venueId!: string | null;

  @Column({ type: "enum", enum: FixtureStatus, default: FixtureStatus.SCHEDULED })
  status!: FixtureStatus;

  @Column({ type: "int", nullable: true })
  homeScore!: number | null;

  @Column({ type: "int", nullable: true })
  awayScore!: number | null;

  @Column({ type: "enum", enum: MatchResult, nullable: true })
  result!: MatchResult | null;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;

  @OneToMany(() => TeamMatchStatistic, (stat) => stat.fixture)
  teamStatistics!: TeamMatchStatistic[];

  @OneToMany(() => PlayerMatchStatistic, (stat) => stat.fixture)
  playerStatistics!: PlayerMatchStatistic[];

  @OneToMany(() => Injury, (injury) => injury.fixture)
  injuries!: Injury[];

  @OneToMany(() => Lineup, (lineup) => lineup.fixture)
  lineups!: Lineup[];

  @OneToMany(() => NewsAnalysis, (analysis) => analysis.fixture)
  newsAnalyses!: NewsAnalysis[];

  @OneToMany(() => FeatureSnapshot, (snapshot) => snapshot.fixture)
  featureSnapshots!: FeatureSnapshot[];

  @OneToMany(() => Prediction, (prediction) => prediction.fixture)
  predictions!: Prediction[];
}
