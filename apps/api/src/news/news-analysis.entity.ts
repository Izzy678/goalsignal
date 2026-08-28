import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { AnalysisType } from "../common/enums";
import { Fixture } from "../fixtures/fixture.entity";
import { NewsSource } from "../sources/news-source.entity";

@Entity("news_analyses")
@Index(["fixtureId", "analysisType"])
export class NewsAnalysis {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  fixtureId!: string;

  @ManyToOne(() => Fixture, (fixture) => fixture.newsAnalyses, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "fixtureId" })
  fixture!: Fixture;

  @Column({ type: "uuid" })
  sourceId!: string;

  @ManyToOne(() => NewsSource, (source) => source.analyses)
  @JoinColumn({ name: "sourceId" })
  source!: NewsSource;

  @Column({ type: "enum", enum: AnalysisType })
  analysisType!: AnalysisType;

  @Column({ type: "jsonb" })
  structuredPayload!: Record<string, unknown>;

  @Column({ type: "varchar", length: 128 })
  model!: string;

  @Column({ type: "varchar", length: 64 })
  promptVersion!: string;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;
}
