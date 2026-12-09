
import { Activity, Database, ShieldCheck } from "lucide-react";

type DashboardSidebarProps = {
  profileCount: number;
};

export default function DashboardSidebar({
  profileCount,
}: DashboardSidebarProps) {
  return (
    <aside className="flex flex-col border-r border-white/[0.07] bg-[#0b1423]/45 px-3 py-6 max-[900px]:px-2.5 max-[900px]:py-5">
      <div className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#687991] max-[900px]:hidden">
        Workspace
      </div>
      <nav aria-label="Main navigation" className="grid gap-1">
        <a
          className="flex min-h-11 items-center gap-3 rounded-xl border border-sky-200/[0.09] bg-sky-300/[0.09] px-3 text-[13px] font-medium text-sky-100 no-underline transition hover:bg-sky-300/[0.13] max-[900px]:justify-center"
          href="#overview"
          title="Overview"
        >
          <Activity size={18} />
          <span className="max-[900px]:hidden">Overview</span>
        </a>

        <a
          className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-medium text-[#9eafc3] no-underline transition hover:bg-white/[0.055] hover:text-[#e8edf5] max-[900px]:justify-center"
          href="#profiles"
          title="Profiles"
        >
          <Database size={18} />

          <span className="max-[900px]:hidden">Profiles</span>

          <span className="ml-auto size-5 shrink-0 rounded-full bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-[#8fa0b5] max-[900px]:hidden">
            {profileCount}
          </span>
        </a>
      </nav>

      <div className="mt-auto border-t border-white/[0.07] px-3 py-4 text-[#9eadc0] max-[900px]:flex max-[900px]:justify-center max-[900px]:px-0">
        <div className="flex gap-2.5">
          <ShieldCheck
            size={17}
            className="mt-0.5 shrink-0 text-sky-200"
          />

          <div className="grid gap-[3px] max-[900px]:hidden">
            <strong className="text-xs font-semibold text-[#d8e3ef]">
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
