"use client";

import Image from "next/image";
import { celestialBodies } from "../constants/celestialBodies";
import Orbit from "./Orbit";
import Planet from "./Planet";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useEffect, useRef, useState } from "react";
import {
  clearError,
  fetchPlanetaryPositions,
  setPlanetAngle,
} from "../store/slices/planetsSlice";
import ErrorMessage from "./ErrorMessage";
import type { PointerEvent } from "react";
import { getAngleFromPosition } from "../utils/getAngleFromPosition";
import { SYSTEM_HEIGHT, SYSTEM_WIDTH } from "../constants/solarSystem";
import cn from "classnames";

type Props = {
  hoveredPlanetId: string | null;
  onHoverChange: (id: string | null) => void;
};

export default function SolarSystem({ hoveredPlanetId, onHoverChange }: Props) {
  const sun = celestialBodies.find((body) => body.id === "sun");
  const angles = useAppSelector((state) => state.planets.angles);
  const planets = celestialBodies.filter((body) => body.id !== "sun");
  const error = useAppSelector((state) => state.planets.error);
  const isError = error !== null;

  const [draggedPlanetId, setDraggedPlanetId] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const containerRef = useRef<HTMLElement>(null);
  const [scaleFactor, setScaleFactor] = useState<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      const widthScale = width / SYSTEM_WIDTH;
      const heightScale = height / SYSTEM_HEIGHT;
      const newScaleFactor = Math.min(widthScale, heightScale, 1);

      setScaleFactor(newScaleFactor);
    });

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  function handlePointerDown(
    planetId: string,
    event: PointerEvent<HTMLImageElement>,
  ) {
    setDraggedPlanetId(planetId);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handleDragEnd() {
    setDraggedPlanetId(null);
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (draggedPlanetId === null) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const x = event.clientX - centerX;
    const y = event.clientY - centerY;

    if (x === 0 && y === 0) {
      return;
    }

    const angle = getAngleFromPosition(x, y);

    dispatch(setPlanetAngle({ id: draggedPlanetId, angle }));
  }

  useEffect(() => {
    dispatch(fetchPlanetaryPositions());
  }, [dispatch]);

  if (!sun) {
    console.error("Sun was not found in celestial bodies.");
    return null;
  }

  return (
    <section
      ref={containerRef}
      className="flex-1 relative isolate min-w-0 min-h-70 sm:min-h-100 lg:min-h-135"
      onPointerMove={handlePointerMove}
    >
      {scaleFactor !== null && (
        <>
          <Image
            src={sun.image}
            alt={sun.name}
            width={sun.size}
            height={sun.size}
            className={cn(
              "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 transition-[filter] duration-300",
              {
                "filter-[drop-shadow(0_0_5px_transparent)_drop-shadow(0_0_30px_rgba(249,115,22,0.8))]":
                  hoveredPlanetId !== sun.id,

                "filter-[drop-shadow(0_0_15px_rgba(255,80,30,0.7))_drop-shadow(0_0_35px_rgba(239,68,68,0.9))]":
                  hoveredPlanetId === sun.id,
              },
            )}
            style={{
              width: sun.size * scaleFactor,
              height: sun.size * scaleFactor,
            }}
            onPointerEnter={() => onHoverChange(sun.id)}
            onPointerLeave={() => onHoverChange(null)}
          />

          {planets.map((planet) => (
            <Orbit
              key={planet.id}
              radius={planet.orbitRadius * scaleFactor}
              isHighlighted={draggedPlanetId === planet.id}
            />
          ))}

          {planets.map((planet) => (
            <Planet
              key={planet.id}
              planet={planet}
              angle={angles[planet.id]}
              onPointerDown={(event) => handlePointerDown(planet.id, event)}
              onDragEnd={handleDragEnd}
              isDragging={draggedPlanetId === planet.id}
              scaleFactor={scaleFactor}
              isHighlighted={hoveredPlanetId === planet.id}
              onPointerEnter={() => onHoverChange(planet.id)}
              onPointerLeave={() => onHoverChange(null)}
            />
          ))}
        </>
      )}

      {isError && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40">
          <ErrorMessage
            message="Unable to load planetary positions. Showing existing positions. Please try again."
            onClose={() => dispatch(clearError())}
          />
        </div>
      )}
    </section>
  );
}
