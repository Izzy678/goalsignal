import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Player } from "../players/player.entity";
import { Lineup } from "./lineup.entity";

@Entity("lineup_players")
export class LineupPlayer {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  lineupId!: string;

  @ManyToOne(() => Lineup, (lineup) => lineup.players, { onDelete: "CASCADE" })
  @JoinColumn({ name: "lineupId" })
  lineup!: Lineup;

  @Column({ type: "uuid" })
  playerId!: string;

  @ManyToOne(() => Player)
  @JoinColumn({ name: "playerId" })
  player!: Player;

  @Column({ type: "varchar", length: 64, nullable: true })
  role!: string | null;

  @Column({ type: "varchar", length: 32, nullable: true })
  position!: string | null;

  @Column({ type: "float", nullable: true })
  starterProbability!: number | null;

  @Column({ type: "boolean", default: false })
  starting!: boolean;
}
