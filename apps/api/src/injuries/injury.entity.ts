import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { InjuryStatus } from "../common/enums";
import { Fixture } from "../fixtures/fixture.entity";
import { Player } from "../players/player.entity";
import { Team } from "../teams/team.entity";

@Entity("injuries")
@Index(["teamId", "playerId"])
export class Injury {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid", nullable: true })
  fixtureId!: string | null;

  @ManyToOne(() => Fixture, (fixture) => fixture.injuries, { nullable: true })
  @JoinColumn({ name: "fixtureId" })
  fixture!: Fixture | null;

  @Column({ type: "uuid" })
  teamId!: string;

  @ManyToOne(() => Team)
  @JoinColumn({ name: "teamId" })
  team!: Team;

  @Column({ type: "uuid" })
  playerId!: string;

  @ManyToOne(() => Player)
  @JoinColumn({ name: "playerId" })
  player!: Player;

  @Column({ type: "enum", enum: InjuryStatus, default: InjuryStatus.UNKNOWN })
  status!: InjuryStatus;

  @Column({ type: "varchar", length: 512, nullable: true })
  reason!: string | null;

  @Column({ type: "timestamptz", nullable: true })
  reportedAt!: Date | null;

  @Column({ type: "timestamptz", nullable: true })
  expectedReturnAt!: Date | null;

  @Column({ type: "varchar", length: 64, nullable: true })
  sourceType!: string | null;

  @Column({ type: "float", nullable: true })
  sourceConfidence!: number | null;

  @Column({ type: "jsonb", nullable: true })
  providerPayload!: Record<string, unknown> | null;
}
