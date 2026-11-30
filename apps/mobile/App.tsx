import "./global.css";

import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import StoreProvider from "./src/store/StoreProvider";
import Header from "./src/components/Header";
import Footer from "./src/components/Footer";

function AppContent() {
  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      <Header />

      <View className="flex-1 items-center justify-center bg-slate-950">
        <Text className="text-white">Solar System</Text>
      </View>

      <Footer />

      <StatusBar style="light" />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <AppContent />
      </StoreProvider>
    </SafeAreaProvider>
  );
}
