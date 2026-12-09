
import { Network } from "lucide-react";

export default function DashboardHeader() {
  return (
    <header className="drag-region flex h-[54px] items-center justify-between border-b border-[#252d3a] bg-[#0d121bcc] px-[22px]">
      <div className="flex items-center gap-[9px] text-sm font-semibold tracking-[-0.015em]">
        <div className="grid size-[27px] place-items-center rounded-lg border border-[#8ba9c94d] bg-[#8ba9c91c] text-[#a9c2dc]">
          <Network size={18} />
        </div>

        <span>DNS Desk</span>

        <span className="text-[11px] font-semibold text-[#707d8e]">
          v0.1
        </span>
      </div>

      <div className="mr-[80px] flex items-center gap-2 text-xs text-[#929eaf] max-[900px]:mr-[95px]">
        <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_#54d89a1a]" />
        Local-first · Windows
      </div>
    </header>
  );
}
