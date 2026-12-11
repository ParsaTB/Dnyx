export type DnsProfile = {
  id: string;
  name: string;
  primary: string;
  secondary?: string;
  accent: "violet" | "cyan" | "emerald" | "amber";
  builtIn?: boolean;
};

export type NetworkAdapter = {
  interfaceIndex: number;
  name: string;
  status: string;
  dnsServers: string[];
  hasDefaultRoute: boolean;
};

export type DnsCheck = {
  server: string;
  reachable: boolean;
  latencyMs?: number;
  message: string;
};

export type ApplyResult =
  | { ok: true; message: string }
  | { ok: false; message: string };

export type DnsApi = {
  profiles: {
    list(): Promise<DnsProfile[]>;
    save(
      profile: Omit<DnsProfile, "id"> & { id?: string },
    ): Promise<DnsProfile[]>;
    remove(id: string): Promise<DnsProfile[]>;
  };
  network: {
    adapters(): Promise<NetworkAdapter[]>;
    apply(interfaceIndex: number, servers: string[]): Promise<ApplyResult>;
    reset(interfaceIndex: number): Promise<ApplyResult>;
    check(server: string): Promise<DnsCheck>;
    onAdaptersChanged(
      callback: (adapters: NetworkAdapter[]) => void,
    ): () => void;
  };
};
