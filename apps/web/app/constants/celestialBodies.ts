import type { CelestialBody } from "../types/celestialBody";

export const celestialBodies: CelestialBody[] = [
  {
    id: "sun",
    name: "Sun",
    image: "/images/planets/sun.webp",
    orbitRadius: 0,
    size: 160,
  },
  {
    id: "mercury",
    name: "Mercury",
    image: "/images/planets/mercury.webp",
    orbitRadius: 130,
    size: 36,
  },
  {
    id: "venus",
    name: "Venus",
    image: "/images/planets/venus.webp",
    orbitRadius: 190,
    size: 54,
  },
  {
    id: "earth",
    name: "Earth",
    image: "/images/planets/earth.webp",
    orbitRadius: 250,
    size: 60,
  },
  {
    id: "mars",
    name: "Mars",
    image: "/images/planets/mars.webp",
    orbitRadius: 310,
    size: 44,
  },
  {
    id: "jupiter",
    name: "Jupiter",
    image: "/images/planets/jupiter.webp",
    orbitRadius: 380,
    size: 110,
  },
  {
    id: "saturn",
    name: "Saturn",
    image: "/images/planets/saturn.webp",
    orbitRadius: 450,
    size: 130,
  },
  {
    id: "uranus",
    name: "Uranus",
    image: "/images/planets/uranus.webp",
    orbitRadius: 520,
    size: 76,
  },
  {
    id: "neptune",
    name: "Neptune",
    image: "/images/planets/neptune.webp",
    orbitRadius: 590,
    size: 70,
  },
];
