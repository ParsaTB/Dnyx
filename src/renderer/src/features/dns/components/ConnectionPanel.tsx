
import {
  Copy,
  RefreshCw,
  ShieldCheck,
  ShieldOff,
  Ban,
} from "lucide-react";

import type { NetworkAdapter, DnsProfile } from "../../../../../shared/types";

import { cx } from "../lib/utils";
import NetworkAdapterSelect from "./NetworkAdaptorSelect";

type ConnectionPanelProps = {
  adapters: NetworkAdapter[];
  selectedAdapter: NetworkAdapter | null;
  adapterIndex: number | null;
  currentDns: string[];
  activeProfile: DnsProfile | null;
  applying: boolean;
  onAdapterChange: (index: number | null) => void;
  onCopy: (value: string) => void;
  onDisconnect: () => void;
};

export default function ConnectionPanel({
  adapters,
  selectedAdapter,
  adapterIndex,
  currentDns,
  activeProfile,
  applying,
  onAdapterChange,
  onCopy,
  onDisconnect,
}: ConnectionPanelProps) {
  const connected = activeProfile !== null;

  return (
    <section
      className={cx(
        "relative overflow-hidden rounded-[15px] border p-[25px_27px] shadow-[0_22px_50px_#0000001c] transition-colors duration-300 max-[780px]:p-[21px]",
        connected
          ? "border-emerald-400/25 bg-[linear-gradient(112deg,#142e2a,#14231f_70%)]"
          : "border-line bg-[linear-gradient(112deg,#19232f,#141a23_70%)]",
      )}
      aria-labelledby="connection-title"
    >
      {/* Connection status */}

      <div className="flex items-center justify-between gap-6 border-b border-white/[0.07] pb-6 max-[780px]:flex-wrap">
        <div className="flex items-center gap-3">
          <span
            className={cx(
              "grid size-[50px] place-items-center rounded-xl",
              connected
                ? "bg-emerald-400/10 text-emerald-300"
                : "bg-[#8ba9c91c] text-[#a9c2dc]",
            )}
          >
            {connected ? (
              <ShieldCheck size={20} />
            ) : (
              <ShieldOff size={20} />
            )}
          </span>

          <div>
            <div className="mb-[5px] flex items-center gap-2">
              <span
                className={cx(
                  "size-1.5 rounded-full",
                  connected
                    ? "bg-emerald-400 shadow-[0_0_0_3px_#54d89a1a]"
                    : "bg-[#778496]",
                )}
              />

              <p
                className={cx(
                  "m-0 text-[11px] font-semibold uppercase tracking-[0.045em]",
                  connected ? "text-emerald-300" : "text-muted",
                )}
              >
                {connected
                  ? "Connected to DNS profile"
                  : "No saved profile active"}
              </p>
            </div>

            <h2
              id="connection-title"
              className="m-0 text-lg font-semibold tracking-[-0.02em]"
            >
              {connected
                ? activeProfile.name
                : selectedAdapter?.name ?? "No adapter detected"}
            </h2>

            <p className="mt-1 text-xs text-muted">
              {connected
                ? "Your adapter is using this DNS profile."
                : "Using automatic or custom DNS configuration."}
            </p>
          </div>
        </div>

        <NetworkAdapterSelect
          adapters={adapters}
          value={adapterIndex}
          onChange={onAdapterChange}
        />
      </div>

      {/* DNS servers and actions */}

      <div className="flex items-center justify-between gap-6 pt-5 max-[780px]:flex-wrap">
        <div>
          <span className="mb-[9px] block text-[11px] font-semibold uppercase tracking-[0.045em] text-muted">
            Current DNS servers
          </span>

          <div className="flex flex-wrap gap-[7px]">
            {currentDns.length > 0 ? (
              currentDns.map((server) => (
                <button
                  key={server}
                  type="button"
                  className={cx(
                    "inline-flex items-center gap-[7px] rounded-[7px] border px-2 py-[5px] font-mono text-xs transition",
                    connected
                      ? "border-emerald-400/20 bg-emerald-950/30 text-emerald-100 hover:border-emerald-400/50"
                      : "border-[#354354] bg-[#0c121a] text-[#c8d5e3] hover:border-[#6686a6] hover:text-[#edf4fb]",
                  )}
                  onClick={() => onCopy(server)}
                  title="Copy DNS address"
                >
                  {server}
                  <Copy size={13} />
                </button>
              ))
            ) : (
              <span className="text-[13px] text-[#929eaf]">
                No DNS servers available
              </span>
            )}
          </div>
        </div>

        {connected && (
          <button
            type="button"
            disabled={applying || adapterIndex === null}
            onClick={onDisconnect}
            className="inline-flex min-h-[37px] items-center justify-center gap-2 rounded-[9px] border border-emerald-400/25 bg-emerald-400/[0.07] px-[13px] text-[12.5px] font-semibold text-emerald-200 transition hover:border-emerald-400/40 hover:bg-emerald-400/[0.12] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {applying ? (
              <RefreshCw size={16} className="animate-spin" />
            ) : (
              <Ban size={16} />
            )}

            Disconnect
          </button>
        )}
      </div>

      {connected && (
        <div className="mt-5 flex items-center gap-2 border-t border-emerald-400/10 pt-4 text-[11px] text-emerald-200/70">
          <ShieldCheck size={14} />
          DNS protection is active through {activeProfile.name}.
        </div>
      )}
    </section>
  );
}
