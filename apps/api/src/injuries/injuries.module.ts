import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Injury } from "./injury.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Injury])],
  exports: [TypeOrmModule],
})
export class InjuriesModule {}
