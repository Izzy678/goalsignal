import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { MatchResult } from "../common/enums";
import { Prediction } from "../predictions/prediction.entity";

@Entity("prediction_evaluations")
export class PredictionEvaluation {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid", unique: true })
  predictionId!: string;

  @OneToOne(() => Prediction, (prediction) => prediction.evaluation, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "predictionId" })
  prediction!: Prediction;

  @Column({ type: "enum", enum: MatchResult })
  actualResult!: MatchResult;

  @Column({ type: "float" })
  brierScore!: number;

  @Column({ type: "float" })
  logLoss!: number;

  @Column({ type: "boolean" })
  correctOutcome!: boolean;

  @Column({ type: "timestamptz" })
  evaluatedAt!: Date;
}
