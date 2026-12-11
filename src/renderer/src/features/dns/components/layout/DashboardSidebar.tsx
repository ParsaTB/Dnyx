import { Activity, Database, ShieldCheck } from "lucide-react";
import logo from "@/assets/dnyx-logo-transparent.png";

type DashboardSidebarProps = {
  profileCount: number;
};

export default function DashboardSidebar({
  profileCount,
}: DashboardSidebarProps) {
  return (
    <aside className="flex h-full w-[230px] shrink-0 flex-col border-r border-white/[0.06] bg-[#0b1423]/10 px-3.5 py-5">
      {/* Brand */}
      <div className="mb-9 flex items-center gap-3 px-1.5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.035] shadow-sm">
          <img
            src={logo}
            alt="Dnyx logo"
            className="size-9 object-contain"
          />
        </div>

        <div className="min-w-0">
          <h2 className="text-[15px] font-bold font-sans tracking-tight text-[#edf4ff]">
            Dnyx
          </h2>
          <p className="mt-0.5 text-[10px] font-medium tracking-[0.12em] text-[#71839c]">
            DNS MANAGER
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#63748c]">
        Workspace
      </div>

      <nav aria-label="Main navigation" className="grid gap-1">
        <a
          href="#overview"
          title="Overview"
          aria-current="page"
          className="group relative flex min-h-10 items-center gap-3 overflow-hidden rounded-lg border border-sky-300/[0.09] bg-sky-400/[0.09] px-3 text-[13px] font-medium text-sky-100 transition-colors hover:bg-sky-400/[0.13] max-[900px]:justify-center"
        >
          <Activity
            size={17}
            strokeWidth={2}
            className="shrink-0 text-sky-300"
          />
          <span className="max-[900px]:hidden">Overview</span>

          <span className="absolute bottom-2 left-0 top-2 w-[2px] rounded-r-full bg-sky-400" />
        </a>

        <a
          href="#profiles"
          title="Profiles"
          className="flex min-h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium text-[#94a5bb] transition-colors hover:bg-white/[0.045] hover:text-[#e5edf8] max-[900px]:justify-center"
        >
          <Database
            size={17}
            strokeWidth={1.8}
            className="shrink-0"
          />

          <span className="max-[900px]:hidden">Profiles</span>

          <span className="ml-auto flex min-w-5 items-center justify-center rounded-md bg-white/[0.055] px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-[#8294aa] max-[900px]:hidden">
            {profileCount}
          </span>
        </a>
      </nav>

      {/* Bottom section */}
      <div className="mt-auto">
        <div className="mb-4 rounded-xl border border-white/[0.055] bg-white/[0.02] p-3 max-[900px]:hidden">
          <div className="mb-2.5 flex items-center gap-2">
            <ShieldCheck
              size={16}
              strokeWidth={1.8}
              className="text-sky-300"
            />
            <span className="text-[11px] font-semibold text-[#dce7f5]">
              Private by design
            </span>
          </div>

          <p className="text-[10px] leading-relaxed text-[#7f91a8]">
            Your DNS profiles and configurations stay stored locally on this PC.
          </p>
        </div>

        <div className="border-t border-white/[0.06] pt-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] text-[#687b94]">
              Made with <span className="text-rose-400">♥</span> by ParsaTB
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}