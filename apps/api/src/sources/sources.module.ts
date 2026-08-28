import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { NewsSource } from "./news-source.entity";

@Module({
  imports: [TypeOrmModule.forFeature([NewsSource])],
  exports: [TypeOrmModule],
})
export class SourcesModule {}
