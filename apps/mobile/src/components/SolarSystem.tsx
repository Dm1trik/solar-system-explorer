import { useEffect, useState } from "react";
import { View, Image } from "react-native";
import type { LayoutChangeEvent } from "react-native";
import Svg, { Ellipse } from "react-native-svg";
import {
  celestialBodies,
  SYSTEM_WIDTH,
  MAX_ORBIT_RADIUS,
  SYSTEM_VERTICAL_PADDING,
  MOBILE_ORBIT_FLATTENING,
  fetchPlanetaryPositions,
} from "@solar-system/core";
import { planetImages } from "../constants/planetImages";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import Planet from "./Planet";
import {
  MOBILE_SYSTEM_WIDTH,
  ORBIT_FLATTENING,
} from "../constants/solarSystem";

export default function SolarSystem() {
  const [layout, setLayout] = useState({
    width: 0,
    height: 0,
  });

  const sun = celestialBodies.find((body) => body.id === "sun");
  const planets = celestialBodies.filter((body) => body.id !== "sun");

  const { width, height } = layout;

  const orbitFlattening = ORBIT_FLATTENING;

  const systemHeight =
    MAX_ORBIT_RADIUS * 2 * orbitFlattening + SYSTEM_VERTICAL_PADDING;

  const scaleFactor = Math.min(
    width / MOBILE_SYSTEM_WIDTH,
    height / MOBILE_SYSTEM_WIDTH,
    1,
  );

  const centerX = width / 2;
  const centerY = height / 2;

  function handleLayout(event: LayoutChangeEvent) {
    const { width, height } = event.nativeEvent.layout;

    setLayout({ width, height });
  }

  if (!sun) {
    return null;
  }

  const sunSize = sun.size * scaleFactor;

  const dispatch = useAppDispatch();
  const angles = useAppSelector((state) => state.planets.angles);

  useEffect(() => {
    dispatch(fetchPlanetaryPositions());
  }, [dispatch]);

  return (
    <View className="relative flex-1" onLayout={handleLayout}>
      {width > 0 && height > 0 && (
        <>
          <Svg width={width} height={height} style={{ position: "absolute" }}>
            {planets.map((planet) => (
              <Ellipse
                key={planet.id}
                cx={centerX}
                cy={centerY}
                rx={planet.orbitRadius * scaleFactor}
                ry={planet.orbitRadius * scaleFactor * orbitFlattening}
                stroke="#64748b"
                strokeWidth={0.7}
                fill="none"
              />
            ))}
          </Svg>

          <Image
            source={planetImages[sun.id]}
            style={{
              position: "absolute",
              width: sunSize,
              height: sunSize,
              left: centerX - sunSize / 2,
              top: centerY - sunSize / 2,
              zIndex: 20,
            }}
            resizeMode="contain"
          />

          {planets.map((planet) => (
            <Planet
              key={planet.id}
              planet={planet}
              angle={angles[planet.id]}
              scaleFactor={scaleFactor}
              orbitFlattening={orbitFlattening}
              centerX={centerX}
              centerY={centerY}
            />
          ))}
        </>
      )}
    </View>
  );
}
