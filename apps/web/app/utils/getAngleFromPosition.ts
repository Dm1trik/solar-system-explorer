import { ORBIT_FLATTENING } from "../constants/solarSystem";

export function getAngleFromPosition(x: number, y: number): number {
  const correctedY = y / ORBIT_FLATTENING;

  const radians = Math.atan2(correctedY, x);
  const degrees = radians * (180 / Math.PI);
  const angle = (degrees + 360) % 360;

  return angle;
}
