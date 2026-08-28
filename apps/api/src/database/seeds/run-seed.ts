import "reflect-metadata";
import dataSource from "../data-source";
import { seedPremierLeague } from "./premier-league.seed";

async function runSeed() {
  await dataSource.initialize();
  await dataSource.runMigrations();

  const competition = await seedPremierLeague(dataSource);
  console.log(`Seeded competition: ${competition.name} (${competition.id})`);

  await dataSource.destroy();
}

runSeed().catch((error) => {
  console.error(error);
  process.exit(1);
});
