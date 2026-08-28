import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Fixture } from "./fixture.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Fixture])],
  exports: [TypeOrmModule],
})
export class FixturesModule {}
