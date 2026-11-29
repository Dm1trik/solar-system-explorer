import Sidebar from "./components/Sidebar";
import SolarSystem from "./components/SolarSystem";

export default function Home() {
  return (
    <main className="flex flex-col lg:flex-row flex-1 bg-[url('/images/space-background.webp')] bg-cover bg-center bg-no-repeat">
      <Sidebar />
      <SolarSystem />
    </main>
  );
}
