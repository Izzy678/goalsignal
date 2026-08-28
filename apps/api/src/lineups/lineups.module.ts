import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Lineup } from "./lineup.entity";
import { LineupPlayer } from "./lineup-player.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Lineup, LineupPlayer])],
  exports: [TypeOrmModule],
})
export class LineupsModule {}
