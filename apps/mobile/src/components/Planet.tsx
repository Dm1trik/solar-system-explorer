import { Image } from "react-native";
import { getPlanetPosition, getPlanetScale } from "@solar-system/core";
import type { CelestialBody } from "@solar-system/core";
import { planetImages } from "../constants/planetImages";
import { PLANET_SIZE_MULTIPLIER } from "../constants/solarSystem";

type Props = {
  planet: CelestialBody;
  angle: number;
  scaleFactor: number;
  orbitFlattening: number;
  centerX: number;
  centerY: number;
};

export default function Planet({
  planet,
  angle,
  scaleFactor,
  orbitFlattening,
  centerX,
  centerY,
}: Props) {
  const { x, y } = getPlanetPosition(
    planet.orbitRadius * scaleFactor,
    angle,
    orbitFlattening,
  );

  const scale = getPlanetScale(angle);
  const size = planet.size * scaleFactor * PLANET_SIZE_MULTIPLIER;

  return (
    <Image
      source={planetImages[planet.id]}
      resizeMode="contain"
      accessibilityLabel={planet.name}
      style={{
        position: "absolute",
        width: size,
        height: size,
        left: centerX + x - size / 2,
        top: centerY + y - size / 2,
        transform: [{ scale }],
        zIndex: y > 0 ? 30 : 10,
      }}
    />
  );
}
