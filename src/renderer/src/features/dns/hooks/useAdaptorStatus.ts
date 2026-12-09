import { NetworkAdapter } from "../../../../../shared/types";

export function useGetAdapterStatus(adapter: NetworkAdapter) {
  if (adapter.status === "Disabled") {
    return "Disabled";
  }

  if (adapter.status !== "Up") {
    return "Disconnected";
  }

  if (!adapter.hasDefaultRoute) {
    return "No internet route";
  }

  return "Available";
}
