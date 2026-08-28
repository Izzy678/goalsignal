import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Fixture } from "../fixtures/fixture.entity";
import { Team } from "../teams/team.entity";

@Entity("team_match_statistics")
@Index(["fixtureId", "teamId"], { unique: true })
export class TeamMatchStatistic {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  fixtureId!: string;

  @ManyToOne(() => Fixture, (fixture) => fixture.teamStatistics, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "fixtureId" })
  fixture!: Fixture;

  @Column({ type: "uuid" })
  teamId!: string;

  @ManyToOne(() => Team)
  @JoinColumn({ name: "teamId" })
  team!: Team;

  @Column({ type: "float", nullable: true })
  possession!: number | null;

  @Column({ type: "int", nullable: true })
  shots!: number | null;

  @Column({ type: "int", nullable: true })
  shotsOnTarget!: number | null;

  @Column({ type: "int", nullable: true })
  shotsInsideBox!: number | null;

  @Column({ type: "int", nullable: true })
  corners!: number | null;

  @Column({ type: "int", nullable: true })
  fouls!: number | null;

  @Column({ type: "int", nullable: true })
  yellowCards!: number | null;

  @Column({ type: "int", nullable: true })
  redCards!: number | null;

  @Column({ type: "float", nullable: true })
  expectedGoals!: number | null;

  @Column({ type: "int", nullable: true })
  goals!: number | null;

  @Column({ type: "jsonb", nullable: true })
  providerPayload!: Record<string, unknown> | null;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;
}
