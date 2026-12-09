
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
        "relative overflow-hidden rounded-2xl border p-7 shadow-[0_24px_64px_#02061740] transition-colors duration-300 max-[780px]:p-5",
        connected
          ? "border-emerald-300/25 bg-[radial-gradient(circle_at_100%_0%,#34d39919,transparent_34%),linear-gradient(120deg,#122a2a,#101d2a_72%)]"
          : "border-sky-200/[0.13] bg-[radial-gradient(circle_at_100%_0%,#38bdf817,transparent_37%),linear-gradient(120deg,#15243a,#101a2a_72%)]",
      )}
      aria-labelledby="connection-title"
    >
      {/* Connection status */}

      <div className="flex items-center justify-between gap-6 border-b border-white/[0.08] pb-6 max-[780px]:flex-wrap">
        <div className="flex items-center gap-3.5">
          <span
            className={cx(
              "grid size-[52px] place-items-center rounded-2xl border",
              connected
                ? "border-emerald-300/15 bg-emerald-400/10 text-emerald-200"
                : "border-sky-200/15 bg-sky-300/10 text-sky-200",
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
                  "size-2 rounded-full",
                  connected
                    ? "bg-emerald-400 shadow-[0_0_0_4px_#54d89a1a]"
                    : "bg-[#8ba2bc] shadow-[0_0_0_4px_#aabbd018]",
                )}
              />

              <p
                className={cx(
                  "m-0 text-[10px] font-semibold uppercase tracking-[0.12em]",
                  connected ? "text-emerald-200" : "text-[#afbed0]",
                )}
              >
                {connected
                  ? "Connected to DNS profile"
                  : "No saved profile active"}
              </p>
            </div>

            <h2
              id="connection-title"
              className="m-0 text-xl font-semibold tracking-[-0.025em] text-white"
            >
              {connected
                ? activeProfile.name
                : selectedAdapter?.name ?? "No adapter detected"}
            </h2>

            <p className="mt-1.5 text-xs leading-5 text-muted">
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
          <span className="mb-2.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9bacc1]">
            Current DNS servers
          </span>

          <div className="flex flex-wrap gap-[7px]">
            {currentDns.length > 0 ? (
              currentDns.map((server) => (
                <button
                  key={server}
                  type="button"
                  className={cx(
                    "inline-flex min-h-8 items-center gap-[7px] rounded-lg border px-2.5 py-1 font-mono text-xs transition duration-200 active:scale-[0.98]",
                    connected
                      ? "border-emerald-300/20 bg-emerald-950/30 text-emerald-100 hover:border-emerald-300/50"
                      : "border-sky-200/15 bg-[#091321]/65 text-[#d5e1ee] hover:border-sky-200/40 hover:text-white",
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
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-emerald-300/25 bg-emerald-400/[0.08] px-3.5 text-[12.5px] font-semibold text-emerald-100 transition duration-200 hover:border-emerald-300/40 hover:bg-emerald-400/[0.14] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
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
        <div className="mt-5 flex items-center gap-2 border-t border-emerald-400/10 pt-4 text-[11px] text-emerald-100/75">
          <ShieldCheck size={14} />
          DNS protection is active through {activeProfile.name}.
        </div>
      )}
    </section>
  );
}
