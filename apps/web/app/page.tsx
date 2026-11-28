import Sidebar from "./components/Sidebar";
import SolarSystem from "./components/SolarSystem";

export default function Home() {
  return (
    <main className="flex flex-1 bg-green-800">
      <Sidebar />
      <SolarSystem />
    </main>
  );
}
