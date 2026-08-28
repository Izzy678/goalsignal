import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PredictionEvaluation } from "./prediction-evaluation.entity";

@Module({
  imports: [TypeOrmModule.forFeature([PredictionEvaluation])],
  exports: [TypeOrmModule],
})
export class EvaluationModule {}
