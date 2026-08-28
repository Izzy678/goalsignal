import { DataSource } from "typeorm";
import { Competition } from "../../competitions/competition.entity";

export const PREMIER_LEAGUE_PROVIDER_ID = "39";

export async function seedPremierLeague(dataSource: DataSource) {
  const competitionRepo = dataSource.getRepository(Competition);

  const existing = await competitionRepo.findOne({
    where: { providerId: PREMIER_LEAGUE_PROVIDER_ID },
  });

  if (existing) {
    return existing;
  }

  return competitionRepo.save(
    competitionRepo.create({
      providerId: PREMIER_LEAGUE_PROVIDER_ID,
      name: "Premier League",
      country: "England",
      type: "league",
      active: true,
    })
  );
}
