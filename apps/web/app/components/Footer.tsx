import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-slate-800 min-h-12 shrink-0 flex flex-col sm:flex-row sm:justify-between px-2 sm:px-4 lg:px-8 py-2 items-center gap-2">
      <Logo size="sm" />
      <p className="text-slate-400 text-xs sm:text-sm text-center sm:text-right">
        Planet sizes and distances are not to scale
      </p>
    </footer>
  );
}
