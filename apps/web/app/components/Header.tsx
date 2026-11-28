import { RefreshCw } from "lucide-react";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="bg-slate-800 h-18 shrink-0 flex justify-between px-8 items-center">
      <div className="flex gap-4 items-center">
        <Logo size="lg" />
        <div className="w-px self-stretch bg-slate-400"></div>
        <p className="text-slate-400">
          Explore planetary positions in an interactive view
        </p>
      </div>
      <button
        type="button"
        className="bg-blue-700 w-32 h-12 rounded-lg cursor-pointer hover:bg-blue-500 transition-colors flex items-center justify-center gap-2"
      >
        <RefreshCw className="size-5" />
        Refresh
      </button>
    </header>
  );
}
