import { celestialBodies } from "../constants/celestialBodies";
import Image from "next/image";

export default function Sidebar() {
  return (
    <aside className="w-60 shrink-0 bg-slate-900/90 p-4 rounded-xl self-start mt-20 mb-4 mx-8 border border-slate-700">
      <h2 className="text-xl font-bold mb-2">Celestial Bodies</h2>
      <ul className="flex flex-col divide-y divide-slate-700">
        {celestialBodies.map((planet) => (
          <li key={planet.id} className="flex items-center py-2 gap-4">
            <Image
              src={planet.image}
              alt=""
              width={40}
              height={40}
              className="object-contain"
            />
            <p className="text-base font-medium">{planet.name}</p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
