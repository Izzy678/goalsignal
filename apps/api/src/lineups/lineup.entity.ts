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
import { LineupType } from "../common/enums";
import { Fixture } from "../fixtures/fixture.entity";
import { Team } from "../teams/team.entity";
import { LineupPlayer } from "./lineup-player.entity";

@Entity("lineups")
@Index(["fixtureId", "teamId", "type"])
export class Lineup {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  fixtureId!: string;

  @ManyToOne(() => Fixture, (fixture) => fixture.lineups, { onDelete: "CASCADE" })
  @JoinColumn({ name: "fixtureId" })
  fixture!: Fixture;

  @Column({ type: "uuid" })
  teamId!: string;

  @ManyToOne(() => Team)
  @JoinColumn({ name: "teamId" })
  team!: Team;

  @Column({ type: "enum", enum: LineupType })
  type!: LineupType;

  @Column({ type: "varchar", length: 32, nullable: true })
  formation!: string | null;

  @Column({ type: "float", nullable: true })
  confidence!: number | null;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @OneToMany(() => LineupPlayer, (player) => player.lineup)
  players!: LineupPlayer[];
}
