import {
  Activity,
  Check,
  Edit3,
  LoaderCircle,
  Play,
  Trash2,
} from "lucide-react";
import type { DnsCheck, DnsProfile } from "../../../../../shared/types";
import { cx, initials } from "../lib/utils";

type Props = {
  profile: DnsProfile;
  check?: DnsCheck;
  busy?: boolean;
  active?: boolean;
  onApply: () => void;
  onCheck: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

const accentClasses: Record<DnsProfile["accent"], string> = {
  violet: "bg-[#8ba9c91c] text-[#a9c2dc]",
  cyan: "bg-cyan-400/10 text-cyan-200",
  emerald: "bg-emerald-400/10 text-emerald-200",
  amber: "bg-amber-400/10 text-amber-200",
};

export function ProfileCard({
  profile,
  check,
  busy = false,
  active = false,
  onApply,
  onCheck,
  onEdit,
  onDelete,
}: Props) {
  const ready = check?.reachable;

  return (
    <article
      className={cx(
        "grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-4 border-b border-white/[0.07] p-5 last:border-b-0 transition-colors duration-200 max-[780px]:grid-cols-[42px_minmax(0,1fr)] max-[780px]:gap-3 max-[780px]:p-4",
        active
          ? "bg-sky-300/[0.075]"
          : "bg-transparent hover:bg-white/[0.035]",
      )}
    >
      <div
        className={cx(
          "grid size-11 place-items-center rounded-xl text-[11px] font-bold",
          accentClasses[profile.accent],
        )}
      >
        {initials(profile.name)}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="m-0 text-[13.5px] font-semibold text-ink">{profile.name}</h3>
          {profile.builtIn && (
            <span className="rounded-full bg-white/[0.07] px-2 py-0.5 text-[10px] font-medium text-muted">
              Built-in
            </span>
          )}
          {active && (
            <span className="rounded-full border border-sky-200/20 bg-sky-300/10 px-2 py-0.5 text-[10px] font-semibold text-sky-100">
              Active
            </span>
          )}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-[7px] font-mono text-xs text-[#b8c7d8]">
          <span>{profile.primary}</span>
          {profile.secondary && (
            <>
              <span className="text-[#647386]">·</span>
              <span>{profile.secondary}</span>
            </>
          )}
        </div>
        <div className="mt-2 flex items-center gap-[7px] text-[11.5px] text-muted">
          {busy ? (
            <>
              <LoaderCircle size={14} className="animate-spin" />
              Checking resolver…
            </>
          ) : check ? (
            <>
              <span
                className={cx(
                  "size-1.5 rounded-full",
                  ready
                    ? "bg-emerald-400 shadow-[0_0_0_3px_#51d69518]"
                    : "bg-rose-400",
                )}
              />
              {ready
                ? `${check.latencyMs} ms · Resolver is available`
                : "Not reachable"}
            </>
          ) : (
            <>
              <Activity size={14} />
              Not tested yet
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 max-[780px]:col-span-2 max-[780px]:mt-1 max-[780px]:justify-end max-[780px]:gap-1">
        <button
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 text-xs font-semibold text-[#cbd7e5] transition duration-200 hover:bg-white/[0.09] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          onClick={onCheck}
          disabled={busy}
        >
          {busy ? (
            <LoaderCircle size={16} className="animate-spin" />
          ) : (
            <Activity size={16} />
          )}
          Test
        </button>

        <button
          className="inline-flex min-h-10 min-w-[88px] items-center justify-center gap-2 rounded-xl bg-sky-300 px-3
           text-xs font-semibold text-[#082033] transition duration-200 hover:bg-sky-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          onClick={onApply}
          disabled={busy || active}
        >
          {ready ? <Check size={16} /> : <Play size={16} />}
          {active ? "Connected" : "Connect"}
        </button>
        
        {!profile.builtIn && (
          <div className="flex gap-1">
            <button
              className="grid size-10 place-items-center rounded-xl text-[#9daebe] transition hover:bg-white/[0.07] hover:text-ink"
              aria-label={`Edit ${profile.name}`}
              onClick={onEdit}
            >
              <Edit3 size={16} />
            </button>
            <button
              className="grid size-10 place-items-center rounded-xl text-[#9daebe] transition hover:bg-rose-400/10 hover:text-rose-300"
              aria-label={`Delete ${profile.name}`}
              onClick={onDelete}
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
