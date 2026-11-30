import "./global.css";

import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-slate-900">
      <Text className="text-2xl font-bold text-white">
        Solar System Explorer
      </Text>

      <Text className="mt-2 text-base text-blue-400">
        NativeWind is working!
      </Text>

      <StatusBar style="light" />
    </View>
  );
}
