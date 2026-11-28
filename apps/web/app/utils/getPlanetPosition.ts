import { ORBIT_FLATTENING } from "../constants/solarSystem";

export function getPlanetPosition(radius: number, angle: number) {
  const radians = angle * (Math.PI / 180);

  const x = radius * Math.cos(radians);
  const y = radius * Math.sin(radians) * ORBIT_FLATTENING;

  return { x, y };
}
