import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-slate-800 h-12 shrink-0 flex justify-between px-8 items-center">
      <Logo size="sm" />
      <p className="text-slate-400 text-sm">
        Planet sizes and distances are not to scale
      </p>
    </footer>
  );
}
