import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TeamMatchStatistic } from "./team-match-statistic.entity";
import { PlayerMatchStatistic } from "./player-match-statistic.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([TeamMatchStatistic, PlayerMatchStatistic]),
  ],
  exports: [TypeOrmModule],
})
export class StatisticsModule {}
