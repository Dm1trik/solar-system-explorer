"use client";
import Image from "next/image";
import { celestialBodies } from "../constants/celestialBodies";
import Orbit from "./Orbit";
import Planet from "./Planet";
import { useEffect } from "react";
import { getPlanetaryPositions } from "@/api/getPlanetaryPositions";
import { getPlanetAngles } from "../utils/getPlanetAngles";

const initialAngles: Record<string, number> = {
  mercury: 30,
  venus: 150,
  earth: 90,
  mars: 220,
  jupiter: 45,
  saturn: 320,
  uranus: 180,
  neptune: 270,
};

export default function SolarSystem() {
  const sun = celestialBodies.find((body) => body.id === "sun");

  useEffect(() => {
    getPlanetaryPositions()
      .then((data) => console.log(getPlanetAngles(data)))
      .catch((error) => console.error(error));
  }, []);

  if (!sun) {
    console.error("Sun was not found in celestial bodies.");
    return null;
  }

  const planets = celestialBodies.filter((body) => body.id !== "sun");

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
        <Planet
          key={planet.id}
          planet={planet}
          angle={initialAngles[planet.id]}
        />
      ))}
    </section>
  );
}
