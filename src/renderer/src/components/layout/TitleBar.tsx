import { ShieldCheck } from "lucide-react";

export function TitleBar() {
  return (
    <header className="fixed top-0 flex h-9 w-full items-center px-4 bg-[#0d1018] border-b border-white/[0.04] z-999">
      {/* Left: Application identity */}
      <div className="flex items-center gap-2 pointer-events-none">
        <ShieldCheck size={16} className="text-blue-400" />
        <span className="text-xs font-semibold text-slate-300">
          DNS Manager
        </span>
      </div>

      {/* Remaining space is draggable */}
      <div className="flex-1 h-full" />
    </header>
  );
}
