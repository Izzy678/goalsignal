import { plainToInstance, Type } from "class-transformer";
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  Min,
  validateSync,
} from "class-validator";

class EnvironmentVariables {
  @IsString()
  @IsNotEmpty()
  DATABASE_URL!: string;

  @Type(() => Number)
  @IsNumber()
  @Min(1)
  PORT = 3001;

  @IsString()
  @IsNotEmpty()
  CORS_ORIGIN = "http://localhost:3000";

  @IsUrl({ require_tld: false })
  @IsOptional()
  WEB_URL = "http://localhost:3000";

  @IsString()
  @IsOptional()
  API_FOOTBALL_KEY?: string;

  @IsString()
  @IsOptional()
  OPENAI_API_KEY?: string;

  @IsString()
  @IsOptional()
  NODE_ENV = "development";
}

export function validateEnv(config: Record<string, unknown>) {
  const validated = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validated, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    throw new Error(errors.toString());
  }

  return validated;
}
