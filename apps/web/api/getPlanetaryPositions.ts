import { PlanetaryPositionsResponse } from "@/app/types/planetaryPositions";

export async function getPlanetaryPositions(): Promise<PlanetaryPositionsResponse> {
  const response = await fetch(
    "https://freehoroscopeapi.com/api/v1/planetary-positions?zodiac=tropical",
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch planetary positions: ${response.status}`);
  }

  const data: PlanetaryPositionsResponse = await response.json();

  return data;
}
