import type { ProfileInput } from "../types";

export const dnsApi = {
  profiles: {
    list: () => window.dns.profiles.list(),

    save: (profile: ProfileInput) => window.dns.profiles.save(profile),

    remove: (id: string) => window.dns.profiles.remove(id),
  },

  network: {
    adapters: () => window.dns.network.adapters(),

    check: (address: string) => window.dns.network.check(address),

    apply: (adapterIndex: number, servers: string[]) =>
      window.dns.network.apply(adapterIndex, servers),

    reset: (adapterIndex: number) => window.dns.network.reset(adapterIndex),
  },
};
