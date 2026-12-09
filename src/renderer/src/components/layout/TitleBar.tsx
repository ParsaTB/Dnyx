import { ShieldCheck } from "lucide-react";

export function TitleBar() {
  return (
    <header className="fixed top-0 z-999 flex h-9 w-full items-center border-b border-white/[0.05] bg-[#080f1d] px-4">
      {/* Left: Application identity */}
      <div className="flex items-center gap-2 pointer-events-none">
        <ShieldCheck size={15} className="text-sky-300" />
        <span className="text-xs font-semibold text-slate-300">
          DNS Manager
        </span>
      </div>

      {/* Remaining space is draggable */}
      <div className="flex-1 h-full" />
    </header>
  );
}
