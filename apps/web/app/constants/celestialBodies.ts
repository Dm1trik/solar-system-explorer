import type { CelestialBody } from "../types/celestialBody";

export const celestialBodies: CelestialBody[] = [
  {
    id: "sun",
    name: "Sun",
    image: "/images/planets/sun.webp",
    orbitRadius: 0,
    size: 128,
  },
  {
    id: "mercury",
    name: "Mercury",
    image: "/images/planets/mercury.webp",
    orbitRadius: 90,
    size: 24,
  },
  {
    id: "venus",
    name: "Venus",
    image: "/images/planets/venus.webp",
    orbitRadius: 130,
    size: 36,
  },
  {
    id: "earth",
    name: "Earth",
    image: "/images/planets/earth.webp",
    orbitRadius: 170,
    size: 40,
  },
  {
    id: "mars",
    name: "Mars",
    image: "/images/planets/mars.webp",
    orbitRadius: 210,
    size: 30,
  },
  {
    id: "jupiter",
    name: "Jupiter",
    image: "/images/planets/jupiter.webp",
    orbitRadius: 250,
    size: 64,
  },
  {
    id: "saturn",
    name: "Saturn",
    image: "/images/planets/saturn.webp",
    orbitRadius: 290,
    size: 80,
  },
  {
    id: "uranus",
    name: "Uranus",
    image: "/images/planets/uranus.webp",
    orbitRadius: 330,
    size: 46,
  },
  {
    id: "neptune",
    name: "Neptune",
    image: "/images/planets/neptune.webp",
    orbitRadius: 370,
    size: 44,
  },
];
