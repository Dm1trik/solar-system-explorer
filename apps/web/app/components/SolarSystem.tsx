"use client";
import Image from "next/image";
import { celestialBodies } from "../constants/celestialBodies";
import Orbit from "./Orbit";

export default function SolarSystem() {
  const sun = celestialBodies.find((body) => body.id === "sun");

  if (!sun) {
    console.error("Sun was not found in celestial bodies.");
    return null;
  }

  const planets = celestialBodies.filter((body) => body.id !== "sun");

  return (
    <section className="flex-1 relative">
      <Image
        src={sun.image}
        alt={sun.name}
        width={sun.size}
        height={sun.size}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      />

      {planets.map((planet) => (
        <Orbit key={planet.id} radius={planet.orbitRadius} />
      ))}
    </section>
  );
}
