
import { ChevronDown } from "lucide-react";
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
  return (
    <div className="w-[237px] max-[780px]:w-full">
      <label
        className="mb-[7px] block text-[11px] text-[#97a0b2]"
        htmlFor="adapter"
      >
        Network adapter
      </label>

      <div className="relative">
        <select
          id="adapter"
          className="w-full appearance-none rounded-lg border border-[#344253] bg-[#0d121a] px-[10px] py-[9px] pr-[31px] text-xs text-[#dce5ef] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ba9c9]"
          value={value ?? ""}
          onChange={(event) => {
            const nextValue = event.target.value;

            onChange(
              nextValue === "" ? null : Number(nextValue),
            );
          }}
        >
          {adapters.length === 0 && (
            <option value="">No network adapter found</option>
          )}

          {adapters.map((adapter) => (
            <option
              key={adapter.interfaceIndex}
              value={adapter.interfaceIndex}
            >
              {adapter.name} · {adapter.status}
            </option>
          ))}
        </select>

        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-[10px] top-[10px] text-[#8e9bad]"
        />
      </div>
    </div>
  );
}
