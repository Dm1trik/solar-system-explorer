import "./global.css";

import { StatusBar } from "expo-status-bar";
import { Text, View, Pressable } from "react-native";
import { useEffect } from "react";
import { fetchPlanetaryPositions } from "@solar-system/core";
import StoreProvider from "./src/store/StoreProvider";
import { useAppDispatch, useAppSelector } from "./src/store/hooks";

function AppContent() {
  const dispatch = useAppDispatch();

  const angles = useAppSelector((state) => state.planets.angles);
  const status = useAppSelector((state) => state.planets.status);
  const error = useAppSelector((state) => state.planets.error);

  useEffect(() => {
    dispatch(fetchPlanetaryPositions());
  }, [dispatch]);

  return (
    <View className="flex-1 items-center justify-center bg-slate-900">
      <Text className="text-2xl font-bold text-white">
        Solar System Explorer
      </Text>

      <Text className="mt-4 text-white">Status: {status}</Text>

      <Text className="mt-2 text-blue-400">
        Earth: {angles.earth.toFixed(2)}°
      </Text>

      {error !== null && <Text className="mt-2 text-red-400">{error}</Text>}

      <Pressable
        className="mt-4 rounded-lg bg-blue-900 px-6 py-3"
        disabled={status === "loading"}
        onPress={() => dispatch(fetchPlanetaryPositions())}
      >
        <Text className="font-bold text-white">Refresh</Text>
      </Pressable>

      <StatusBar style="light" />
    </View>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
