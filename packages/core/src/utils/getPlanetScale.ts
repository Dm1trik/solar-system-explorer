import { PERSPECTIVE_STRENGTH } from "@solar-system/core";

export function getPlanetScale(angle: number) {
  const radians = angle * (Math.PI / 180);

  return 1 + Math.sin(radians) * PERSPECTIVE_STRENGTH;
}
