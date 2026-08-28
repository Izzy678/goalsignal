import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { FeatureSnapshot } from "./feature-snapshot.entity";

@Module({
  imports: [TypeOrmModule.forFeature([FeatureSnapshot])],
  exports: [TypeOrmModule],
})
export class FeaturesModule {}
