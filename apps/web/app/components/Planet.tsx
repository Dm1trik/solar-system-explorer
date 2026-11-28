import { CelestialBody } from "../types/celestialBody";
import Image from "next/image";
import { getPlanetPosition } from "../utils/getPlanetPosition";
import { getPlanetScale } from "../utils/getPlanetScale";

type Props = {
  planet: CelestialBody;
  angle: number;
};

export default function Planet({ planet, angle }: Props) {
  const { x, y } = getPlanetPosition(planet.orbitRadius, angle);
  const scale = getPlanetScale(angle);

  return (
    <Image
      src={planet.image}
      alt={planet.name}
      width={planet.size}
      height={planet.size}
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `calc(50% + ${Number(x.toFixed(3))}px)`,
        top: `calc(50% + ${Number(y.toFixed(3))}px)`,
        scale: Number(scale.toFixed(3)),
        zIndex: y > 0 ? 30 : 10,
      }}
    />
  );
}
