
import { Network } from "lucide-react";

export default function DashboardHeader() {
  return (
    <header className="drag-region flex h-[54px] items-center justify-between border-b border-white/[0.07] bg-[#0b1423]/85 px-6 backdrop-blur-xl">
      <div className="flex items-center gap-2.5 text-sm font-semibold tracking-[-0.015em]">
        <div className="grid size-7 place-items-center rounded-lg border border-sky-200/20 bg-sky-300/10 text-sky-200 shadow-[inset_0_1px_0_#ffffff12]">
          <Network size={18} />
        </div>

        <span className="text-slate-50">Dnyx</span>

        <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-medium text-[#93a4ba]">
          v0.1
        </span>
      </div>

      <div className="mr-10 flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.035] px-2.5 py-1 text-[11px] text-[#afbdcf] max-[900px]:mr-[95px]">
        <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_#54d89a1f]" />
        <span className="max-[600px]:hidden">Local-first</span>
        <span className="text-[#6f8096] max-[600px]:hidden">·</span>
        Windows
      </div>
    </header>
  );
}
