import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ModelVersion } from "./model-version.entity";

@Module({
  imports: [TypeOrmModule.forFeature([ModelVersion])],
  exports: [TypeOrmModule],
})
export class ModelsModule {}
