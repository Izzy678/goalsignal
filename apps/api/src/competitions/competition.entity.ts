import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Season } from "../seasons/season.entity";

@Entity("competitions")
export class Competition {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Index({ unique: true })
  @Column({ type: "varchar", length: 64 })
  providerId!: string;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column({ type: "varchar", length: 128 })
  country!: string;

  @Column({ type: "varchar", length: 64 })
  type!: string;

  @Column({ type: "boolean", default: true })
  active!: boolean;

  @OneToMany(() => Season, (season) => season.competition)
  seasons!: Season[];
}
