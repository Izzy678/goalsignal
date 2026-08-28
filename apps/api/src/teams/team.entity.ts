import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Fixture } from "../fixtures/fixture.entity";
import { Player } from "../players/player.entity";

@Entity("teams")
export class Team {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Index({ unique: true })
  @Column({ type: "varchar", length: 64 })
  providerId!: string;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column({ type: "varchar", length: 64, nullable: true })
  shortName!: string | null;

  @Column({ type: "varchar", length: 128, nullable: true })
  country!: string | null;

  @Column({ type: "varchar", length: 512, nullable: true })
  logoUrl!: string | null;

  @Column({ type: "varchar", length: 64, nullable: true })
  venueId!: string | null;

  @OneToMany(() => Player, (player) => player.currentTeam)
  players!: Player[];

  @OneToMany(() => Fixture, (fixture) => fixture.homeTeam)
  homeFixtures!: Fixture[];

  @OneToMany(() => Fixture, (fixture) => fixture.awayTeam)
  awayFixtures!: Fixture[];
}
