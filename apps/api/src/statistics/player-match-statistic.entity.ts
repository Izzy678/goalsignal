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
import { Player } from "../players/player.entity";
import { Team } from "../teams/team.entity";

@Entity("player_match_statistics")
@Index(["fixtureId", "playerId"], { unique: true })
export class PlayerMatchStatistic {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  fixtureId!: string;

  @ManyToOne(() => Fixture, (fixture) => fixture.playerStatistics, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "fixtureId" })
  fixture!: Fixture;

  @Column({ type: "uuid" })
  playerId!: string;

  @ManyToOne(() => Player)
  @JoinColumn({ name: "playerId" })
  player!: Player;

  @Column({ type: "uuid" })
  teamId!: string;

  @ManyToOne(() => Team)
  @JoinColumn({ name: "teamId" })
  team!: Team;

  @Column({ type: "int", nullable: true })
  minutes!: number | null;

  @Column({ type: "boolean", default: false })
  starter!: boolean;

  @Column({ type: "float", nullable: true })
  rating!: number | null;

  @Column({ type: "int", nullable: true })
  goals!: number | null;

  @Column({ type: "int", nullable: true })
  assists!: number | null;

  @Column({ type: "int", nullable: true })
  shots!: number | null;

  @Column({ type: "int", nullable: true })
  keyPasses!: number | null;

  @Column({ type: "int", nullable: true })
  tackles!: number | null;

  @Column({ type: "int", nullable: true })
  cards!: number | null;

  @Column({ type: "float", nullable: true })
  expectedGoals!: number | null;

  @Column({ type: "float", nullable: true })
  expectedAssists!: number | null;

  @Column({ type: "jsonb", nullable: true })
  providerPayload!: Record<string, unknown> | null;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;
}
