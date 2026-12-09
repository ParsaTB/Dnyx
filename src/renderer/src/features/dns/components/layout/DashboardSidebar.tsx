
import { Activity, Database, ShieldCheck } from "lucide-react";

type DashboardSidebarProps = {
  profileCount: number;
};

export default function DashboardSidebar({
  profileCount,
}: DashboardSidebarProps) {
  return (
    <aside className="flex flex-col border-r border-[#252d3a] bg-[#0d1218a8] px-[13px] py-[26px] max-[900px]:px-[10px] max-[900px]:py-5">
      <nav aria-label="Main navigation" className="grid gap-[3px]">
        <a
          className="flex items-center gap-[11px] rounded-[9px] bg-[#8ba9c91c] px-[11px] py-[10px] font-medium text-[#c5d7e9] no-underline hover:bg-white/[0.04] max-[900px]:justify-center"
          href="#overview"
          title="Overview"
        >
          <Activity size={18} />
          <span className="max-[900px]:hidden">Overview</span>
        </a>

        <a
          className="flex items-center gap-[11px] rounded-[9px] px-[11px] py-[10px] font-medium text-[#929eaf] no-underline hover:bg-white/[0.04] hover:text-[#e8edf5] max-[900px]:justify-center"
          href="#profiles"
          title="Profiles"
        >
          <Database size={18} />

          <span className="max-[900px]:hidden">Profiles</span>

          <span className="ml-auto text-[11px] text-[#778496] max-[900px]:hidden">
            {profileCount}
          </span>
        </a>
      </nav>

      <div className="mt-auto border-t border-[#252d3a] px-[10px] py-[13px] text-[#929eaf] max-[900px]:flex max-[900px]:justify-center max-[900px]:px-0">
        <div className="flex gap-[10px]">
          <ShieldCheck
            size={17}
            className="mt-0.5 shrink-0 text-[#9bb9d8]"
          />

          <div className="grid gap-[3px] max-[900px]:hidden">
            <strong className="text-xs font-semibold text-[#c8d2df]">
              Private by design
            </strong>

            <span className="text-[11px] leading-[1.4]">
              Profiles stay on this PC.
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
