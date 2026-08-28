import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Team } from "../teams/team.entity";

@Entity("players")
export class Player {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Index({ unique: true })
  @Column({ type: "varchar", length: 64 })
  providerId!: string;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column({ type: "date", nullable: true })
  dateOfBirth!: string | null;

  @Column({ type: "varchar", length: 128, nullable: true })
  nationality!: string | null;

  @Column({ type: "varchar", length: 64, nullable: true })
  primaryPosition!: string | null;

  @Column({ type: "uuid", nullable: true })
  currentTeamId!: string | null;

  @ManyToOne(() => Team, (team) => team.players, { nullable: true })
  @JoinColumn({ name: "currentTeamId" })
  currentTeam!: Team | null;
}
