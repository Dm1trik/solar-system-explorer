import type { PlanetaryPositionsResponse } from "@/app/types/planetaryPositions";

export async function getPlanetaryPositions(): Promise<PlanetaryPositionsResponse> {
  const response = await fetch(
    "https://freehoroscopeapi.com/api/v1/planetary-positions?zodiac=tropical",
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch planetary positions: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!isPlanetaryPositionsResponse(data)) {
    throw new Error("Invalid planetary positions response.");
  }

  return data;
}

function isPlanetaryPositionsResponse(
  data: unknown,
): data is PlanetaryPositionsResponse {
  if (typeof data !== "object" || data === null || !("bodies" in data)) {
    return false;
  }

  const { bodies } = data;

  if (typeof bodies !== "object" || bodies === null || Array.isArray(bodies)) {
    return false;
  }

  return Object.values(bodies).every((body) => {
    return (
      typeof body === "object" &&
      body !== null &&
      !Array.isArray(body) &&
      "longitude" in body &&
      typeof body.longitude === "number" &&
      Number.isFinite(body.longitude)
    );
  });
}
