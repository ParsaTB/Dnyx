
import { ChevronDown, Check, Sparkles } from "lucide-react";
import { Select } from "@base-ui/react/select";
import { NetworkAdapter } from "../../../../../shared/types";

type NetworkAdapterSelectProps = {
  adapters: NetworkAdapter[];
  value: number | null;
  onChange: (value: number | null) => void;
};

export default function NetworkAdapterSelect({
  adapters,
  value,
  onChange,
}: NetworkAdapterSelectProps) {
  // console.log("ALL ADAPTERS:", adapters);
  
  const recommendedAdapter = adapters.find(
    (adapter) => adapter.hasDefaultRoute === true,
  );
    
  const selectedAdapter = adapters.find(
    (adapter) => adapter.interfaceIndex === value,
  );

  const isSelectedRecommended =
    selectedAdapter?.interfaceIndex ===
    recommendedAdapter?.interfaceIndex;

  console.log(recommendedAdapter)

  return (
    <div className="w-[246px] max-[780px]:w-full">
      <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9bacc1]">
        Network adapter
      </label>

      <Select.Root
        items={adapters.map((adapter) => ({
          value: adapter.interfaceIndex,
          label: `${adapter.name} · ${adapter.status}`,
        }))}
        value={value}
        onValueChange={onChange}
      >
        <Select.Trigger
          className="flex min-h-10 w-full items-center justify-between rounded-xl border border-white/[0.11] bg-[#091321]/70 px-3 text-xs text-[#e1eaf3] outline-none transition hover:border-white/[0.18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={adapters.length === 0}
          aria-label="Network adapter"
        >
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <Select.Value placeholder="Select adapter">
              {selectedAdapter?.name}
            </Select.Value>

            {isSelectedRecommended && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-sky-300/20 bg-sky-300/10 px-1.5 py-0.5 text-[9px] font-semibold text-sky-200">
                <Sparkles size={9} />
                Recommended
              </span>
            )}
          </div>

          <Select.Icon>
            <ChevronDown size={16} className="text-[#8e9bad]" />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Positioner sideOffset={6} className="z-50">
            <Select.Popup className="min-w-[var(--anchor-width)] overflow-hidden rounded-xl border border-white/[0.12] bg-[#0c1727] p-1.5 shadow-2xl">
              <Select.List>
                {adapters.map((adapter) => {
                  const isRecommended =
                    adapter.interfaceIndex ===
                    recommendedAdapter?.interfaceIndex;

                  const isAvailable =
                    adapter.status.toLowerCase() === "up" &&
                    adapter.hasDefaultRoute;

                  return (
                    <Select.Item
                      key={adapter.interfaceIndex}
                      value={adapter.interfaceIndex}
                      className={`
                        group flex cursor-pointer items-center justify-between
                        gap-3 rounded-lg px-2.5 py-2.5 text-sm outline-none
                        transition-colors text-[#dce5ef]
                        data-[highlighted]:bg-white/[0.06]
                        data-[selected]:text-white
                        ${
                          isRecommended
                            ? "bg-sky-400/[0.07] data-[highlighted]:bg-sky-400/[0.12]"
                            : ""
                        }
                      `}
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-2.5">
                        <div className="flex min-w-0 flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <Select.ItemText>
                              <span className="truncate font-medium">
                                {adapter.name}
                              </span>
                            </Select.ItemText>

                            {isRecommended && (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-sky-300/20 bg-sky-300/10 px-1.5 py-0.5 text-[9px] font-semibold tracking-wide text-sky-200">
                                <Sparkles size={9} />
                                Recommended
                              </span>
                            )}
                          </div>

                          <span className="text-[10px] text-[#8191a6]">
                            {isRecommended
                              ? "Active internet connection"
                              : isAvailable
                                ? "Available"
                                : adapter.status.toLowerCase() === "up"
                                  ? "No default route"
                                  : adapter.status}
                          </span>
                        </div>
                      </div>

                      <Select.ItemIndicator>
                        <Check
                          size={15}
                          className="shrink-0 text-sky-200"
                        />
                      </Select.ItemIndicator>
                    </Select.Item>
                  );
                })}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
