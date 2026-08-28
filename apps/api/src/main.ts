import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { DataSource } from "typeorm";
import { AppModule } from "./app.module";
import { AppConfigService } from "./config/app-config.service";
import { GlobalExceptionFilter } from "./common/filters/global-exception.filter";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(AppConfigService);
  const dataSource = app.get(DataSource);

  await dataSource.runMigrations();

  app.enableCors({
    origin: config.corsOrigin,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  );

  app.useGlobalFilters(new GlobalExceptionFilter());
  app.setGlobalPrefix("api");

  await app.listen(config.port);
  console.log(`API running on http://localhost:${config.port}/api`);
}

bootstrap();
