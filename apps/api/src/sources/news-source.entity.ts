import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { NewsAnalysis } from "../news/news-analysis.entity";

@Entity("news_sources")
export class NewsSource {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Index({ unique: true })
  @Column({ type: "varchar", length: 2048 })
  url!: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  publisher!: string | null;

  @Column({ type: "varchar", length: 1024, nullable: true })
  headline!: string | null;

  @Column({ type: "timestamptz", nullable: true })
  publishedAt!: Date | null;

  @Column({ type: "timestamptz" })
  retrievedAt!: Date;

  @Column({ type: "varchar", length: 64, nullable: true })
  sourceType!: string | null;

  @Column({ type: "float", nullable: true })
  reliabilityScore!: number | null;

  @Index()
  @Column({ type: "varchar", length: 128 })
  contentHash!: string;

  @Column({ type: "text", nullable: true })
  rawContent!: string | null;

  @OneToMany(() => NewsAnalysis, (analysis) => analysis.source)
  analyses!: NewsAnalysis[];
}
