import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Competition } from "../competitions/competition.entity";
import { Fixture } from "../fixtures/fixture.entity";

@Entity("seasons")
export class Season {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  competitionId!: string;

  @ManyToOne(() => Competition, (competition) => competition.seasons, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "competitionId" })
  competition!: Competition;

  @Index({ unique: true })
  @Column({ type: "varchar", length: 64 })
  providerSeason!: string;

  @Column({ type: "date" })
  startDate!: string;

  @Column({ type: "date" })
  endDate!: string;

  @Column({ type: "boolean", default: false })
  current!: boolean;

  @OneToMany(() => Fixture, (fixture) => fixture.season)
  fixtures!: Fixture[];
}
