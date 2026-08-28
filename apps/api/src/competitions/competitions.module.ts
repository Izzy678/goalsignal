import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Competition } from "./competition.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Competition])],
  exports: [TypeOrmModule],
})
export class CompetitionsModule {}
