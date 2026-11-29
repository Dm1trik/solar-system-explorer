"use client";
import Image from "next/image";
import { celestialBodies } from "../constants/celestialBodies";
import Orbit from "./Orbit";
import Planet from "./Planet";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useEffect } from "react";
import {
  clearError,
  fetchPlanetaryPositions,
} from "../store/slices/planetsSlice";
import ErrorMessage from "./ErrorMessage";

export default function SolarSystem() {
  const sun = celestialBodies.find((body) => body.id === "sun");
  const angles = useAppSelector((state) => state.planets.angles);
  const planets = celestialBodies.filter((body) => body.id !== "sun");
  const error = useAppSelector((state) => state.planets.error);
  const isError = error !== null;

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchPlanetaryPositions());
  }, [dispatch]);

  if (!sun) {
    console.error("Sun was not found in celestial bodies.");
    return null;
  }

  return (
    <section className="flex-1 relative isolate">
      <Image
        src={sun.image}
        alt={sun.name}
        width={sun.size}
        height={sun.size}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 drop-shadow-[0_0_30px_rgba(249,115,22,0.8)]"
      />

      {planets.map((planet) => (
        <Orbit key={planet.id} radius={planet.orbitRadius} />
      ))}

      {planets.map((planet) => (
        <Planet key={planet.id} planet={planet} angle={angles[planet.id]} />
      ))}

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
