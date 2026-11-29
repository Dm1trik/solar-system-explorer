import { CelestialBody } from "../types/celestialBody";
import Image from "next/image";
import { getPlanetPosition } from "../utils/getPlanetPosition";
import { getPlanetScale } from "../utils/getPlanetScale";
import type { PointerEvent } from "react";
import cn from "classnames";

type Props = {
  planet: CelestialBody;
  angle: number;
  onPointerDown: (event: PointerEvent<HTMLImageElement>) => void;
  onDragEnd: () => void;
  isDragging: boolean;
};

export default function Planet({
  planet,
  angle,
  onPointerDown,
  onDragEnd,
  isDragging,
}: Props) {
  const { x, y } = getPlanetPosition(planet.orbitRadius, angle);
  const scale = getPlanetScale(angle);

  return (
    <Image
      src={planet.image}
      alt={planet.name}
      width={planet.size}
      height={planet.size}
      draggable={false}
      className={cn(
        "absolute -translate-x-1/2 -translate-y-1/2 select-none touch-none",
        {
          "cursor-grab": !isDragging,
          "cursor-grabbing": isDragging,
        },
      )}
      style={{
        left: `calc(50% + ${Number(x.toFixed(3))}px)`,
        top: `calc(50% + ${Number(y.toFixed(3))}px)`,
        scale: Number(scale.toFixed(3)),
        zIndex: y > 0 ? 30 : 10,
      }}
      onPointerDown={onPointerDown}
      onPointerUp={onDragEnd}
      onPointerCancel={onDragEnd}
      onLostPointerCapture={onDragEnd}
    />
  );
}
