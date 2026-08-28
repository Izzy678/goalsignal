import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { ModelType } from "../common/enums";
import { Prediction } from "../predictions/prediction.entity";

@Entity("model_versions")
@Index(["name"], { unique: true })
export class ModelVersion {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 128 })
  name!: string;

  @Column({ type: "enum", enum: ModelType })
  type!: ModelType;

  @Column({ type: "varchar", length: 32 })
  version!: string;

  @Column({ type: "jsonb", default: {} })
  config!: Record<string, unknown>;

  @Column({ type: "boolean", default: true })
  active!: boolean;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @OneToMany(() => Prediction, (prediction) => prediction.modelVersion)
  predictions!: Prediction[];
}
