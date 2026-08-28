import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Fixture } from "../fixtures/fixture.entity";
import { Prediction } from "../predictions/prediction.entity";

@Entity("feature_snapshots")
@Index(["fixtureId", "generatedAt"])
export class FeatureSnapshot {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  fixtureId!: string;

  @ManyToOne(() => Fixture, (fixture) => fixture.featureSnapshots, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "fixtureId" })
  fixture!: Fixture;

  @Column({ type: "timestamptz" })
  generatedAt!: Date;

  @Column({ type: "varchar", length: 64 })
  featureVersion!: string;

  @Column({ type: "jsonb" })
  features!: Record<string, unknown>;

  @Column({ type: "timestamptz" })
  inputDataCutoff!: Date;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @OneToMany(() => Prediction, (prediction) => prediction.featureSnapshot)
  predictions!: Prediction[];
}
