import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Fixture } from "../fixtures/fixture.entity";
import { FeatureSnapshot } from "../features/feature-snapshot.entity";
import { ModelVersion } from "../models/model-version.entity";
import { PredictionEvaluation } from "../evaluation/prediction-evaluation.entity";

@Entity("predictions")
@Index(["fixtureId", "generatedAt"])
export class Prediction {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  fixtureId!: string;

  @ManyToOne(() => Fixture, (fixture) => fixture.predictions)
  @JoinColumn({ name: "fixtureId" })
  fixture!: Fixture;

  @Column({ type: "uuid" })
  modelVersionId!: string;

  @ManyToOne(() => ModelVersion, (modelVersion) => modelVersion.predictions)
  @JoinColumn({ name: "modelVersionId" })
  modelVersion!: ModelVersion;

  @Column({ type: "uuid" })
  featureSnapshotId!: string;

  @ManyToOne(() => FeatureSnapshot, (snapshot) => snapshot.predictions)
  @JoinColumn({ name: "featureSnapshotId" })
  featureSnapshot!: FeatureSnapshot;

  @Column({ type: "timestamptz" })
  generatedAt!: Date;

  @Column({ type: "int" })
  predictionHorizonMinutes!: number;

  @Column({ type: "float" })
  homeProbability!: number;

  @Column({ type: "float" })
  drawProbability!: number;

  @Column({ type: "float" })
  awayProbability!: number;

  @Column({ type: "float", nullable: true })
  expectedHomeGoals!: number | null;

  @Column({ type: "float", nullable: true })
  expectedAwayGoals!: number | null;

  @Column({ type: "float", nullable: true })
  confidence!: number | null;

  @Column({ type: "jsonb", default: {} })
  metadata!: Record<string, unknown>;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @OneToOne(() => PredictionEvaluation, (evaluation) => evaluation.prediction)
  evaluation!: PredictionEvaluation | null;
}
