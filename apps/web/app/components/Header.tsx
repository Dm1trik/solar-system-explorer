import Logo from "./Logo";
import RefreshButton from "./RefreshButton";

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
      <RefreshButton />
    </header>
  );
}
