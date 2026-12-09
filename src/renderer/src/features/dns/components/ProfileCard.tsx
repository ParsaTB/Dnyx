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
        "grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-4 first:rounded-t-xl last:rounded-b-xl border p-4 transition-colors max-[780px]:grid-cols-[40px_minmax(0,1fr)_auto]",
        active
          ? "border-line bg-panel-raised"
          : "border-line bg-panel hover:border-[#405064]",
      )}
    >
      <div
        className={cx(
          "grid size-10 place-items-center rounded-[11px] text-[11px] font-bold",
          accentClasses[profile.accent],
        )}
      >
        {initials(profile.name)}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="m-0 text-sm font-semibold text-ink">{profile.name}</h3>
          {profile.builtIn && (
            <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-muted">
              Built-in
            </span>
          )}
          {active && (
            <span className="rounded-full border border-[#54799C]/40 bg-[#54799C]/15 px-2 py-0.5 text-[10px] font-semibold text-[#b8d0e8]">
              Active
            </span>
          )}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-[7px] font-mono text-xs text-[#aebdcd]">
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

      <div className="flex items-center gap-2 max-[780px]:gap-1">
        <button
          className="inline-flex min-h-9 items-center justify-center gap-2 rounded-lg bg-white/[0.05] px-3 text-xs font-semibold text-[#c4cfdb] transition hover:bg-white/[0.09] disabled:cursor-not-allowed disabled:opacity-50"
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
          className="inline-flex min-h-9 min-w-[77px] items-center justify-center gap-2 rounded-lg bg-[#8ba9c9] px-3
           text-xs font-semibold text-[#101923] transition hover:bg-[#a1bad4] disabled:cursor-not-allowed disabled:opacity-50"
          onClick={onApply}
          disabled={busy || active}
        >
          {ready ? <Check size={16} /> : <Play size={16} />}
          {active ? "Connected" : "Connect"}
        </button>
        
        {!profile.builtIn && (
          <div className="flex gap-1">
            <button
              className="grid size-8 place-items-center rounded-lg text-[#9daebe] transition hover:bg-white/[0.07] hover:text-ink"
              aria-label={`Edit ${profile.name}`}
              onClick={onEdit}
            >
              <Edit3 size={16} />
            </button>
            <button
              className="grid size-8 place-items-center rounded-lg text-[#9daebe] transition hover:bg-rose-400/10 hover:text-rose-300"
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
