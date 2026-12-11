import { useCallback, useEffect, useMemo, useState } from "react";
import {
  DnsCheck,
  DnsProfile,
  NetworkAdapter,
} from "../../../../../shared/types";

type Notice = {
  tone: "success" | "error";
  text: string;
} | null;

type ProfileInput = Omit<DnsProfile, "id"> & {
  id?: string;
};

function normalizeDnsServers(servers: (string | null | undefined)[]): string[] {
  return [
    ...new Set(
      servers
        .filter(
          (server): server is string =>
            typeof server === "string" && server.trim().length > 0,
        )
        .map((server) => server.trim().toLowerCase()),
    ),
  ].sort();
}

function matchesDnsProfile(currentDns: string[], profile: DnsProfile): boolean {
  const configuredServers = normalizeDnsServers(currentDns);

  const profileServers = normalizeDnsServers([
    profile.primary,
    ...(profile.secondary ? [profile.secondary] : []),
  ]);

  return (
    configuredServers.length === profileServers.length &&
    configuredServers.every((server, index) => server === profileServers[index])
  );
}

function getRecommendedAdapter(
  adapters: NetworkAdapter[],
): NetworkAdapter | undefined {
  return adapters.find(
    (adapter) =>
      adapter.hasDefaultRoute && adapter.status.toLowerCase() === "up",
  );
}

export function useDnsDashboard() {
  const [profiles, setProfiles] = useState<DnsProfile[]>([]);
  const [adapters, setAdapters] = useState<NetworkAdapter[]>([]);
  const [adapterIndex, setAdapterIndex] = useState<number | null>(null);
  const [checks, setChecks] = useState<Record<string, DnsCheck>>({});

  const [testing, setTesting] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);
  const [loading, setLoading] = useState(true);

  const [editing, setEditing] = useState<DnsProfile | null | undefined>(
    undefined,
  );

  const [notice, setNotice] = useState<Notice>(null);

  const selectedAdapter = useMemo(
    () =>
      adapters.find((adapter) => adapter.interfaceIndex === adapterIndex) ??
      null,
    [adapters, adapterIndex],
  );

  const currentDns = selectedAdapter?.dnsServers ?? [];

  const activeProfile = useMemo(
    () =>
      profiles.find((profile) => matchesDnsProfile(currentDns, profile)) ??
      null,
    [profiles, currentDns],
  );

  const showNotice = useCallback((nextNotice: Exclude<Notice, null>) => {
    setNotice(nextNotice);
  }, []);

  const refreshNetwork = useCallback(async () => {
    const latest = await window.dns.network.adapters();

    setAdapters(latest);

    setAdapterIndex((previous) => {
      const previousStillExists =
        previous !== null &&
        latest.some((adapter) => adapter.interfaceIndex === previous);

      if (previousStillExists) return previous;

      const recommended = getRecommendedAdapter(latest);

      return (
        recommended?.interfaceIndex ??
        latest.find((adapter) => adapter.status.toLowerCase() === "up")
          ?.interfaceIndex ??
        latest[0].interfaceIndex ??
        null
      );
    });
  }, []);

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const [nextProfiles] = await Promise.all([
        window.dns.profiles.list(),
        refreshNetwork(),
      ]);

      setProfiles(nextProfiles);
    } catch (error) {
      showNotice({
        tone: "error",
        text:
          error instanceof Error
            ? error.message
            : "Could not load local network details.",
      });
    } finally {
      setLoading(false);
    }
  }, [refreshNetwork, showNotice]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!notice) return;

    const timeout = window.setTimeout(() => setNotice(null), 6_000);

    return () => window.clearTimeout(timeout);
  }, [notice]);

  const testProfile = useCallback(
    async (profile: DnsProfile) => {
      setTesting(profile.id);

      try {
        const result = await window.dns.network.check(profile.primary);

        setChecks((previous) => ({
          ...previous,
          [profile.id]: result,
        }));
      } catch {
        showNotice({
          tone: "error",
          text: "The DNS test could not be completed.",
        });
      } finally {
        setTesting(null);
      }
    },
    [showNotice],
  );

  const applyProfile = useCallback(
    async (profile: DnsProfile) => {
      if (adapterIndex === null) {
        showNotice({
          tone: "error",
          text: "Select a network adapter first.",
        });
        return;
      }

      setApplying(true);

      try {
        const servers = [
          profile.primary,
          ...(profile.secondary ? [profile.secondary] : []),
        ];

        const result = await window.dns.network.apply(adapterIndex, servers);

        showNotice({
          tone: result.ok ? "success" : "error",
          text: result.message,
        });

        if (result.ok) {
          await refreshNetwork();
        }
      } catch (error) {
        showNotice({
          tone: "error",
          text:
            error instanceof Error
              ? error.message
              : "Could not apply DNS settings.",
        });
      } finally {
        setApplying(false);
      }
    },
    [adapterIndex, refreshNetwork, showNotice],
  );

  const resetDns = useCallback(async () => {
    if (adapterIndex === null) return;

    setApplying(true);

    try {
      const result = await window.dns.network.reset(adapterIndex);

      showNotice({
        tone: result.ok ? "success" : "error",
        text: result.message,
      });

      if (result.ok) {
        await refreshNetwork();
      }
    } catch (error) {
      showNotice({
        tone: "error",
        text:
          error instanceof Error
            ? error.message
            : "Could not restore automatic DNS.",
      });
    } finally {
      setApplying(false);
    }
  }, [adapterIndex, refreshNetwork, showNotice]);

  useEffect(() => {
    const unsubscribe = window.dns.network.onAdaptersChanged(
      (adapters)=> {
        setAdapters(adapters);
      }
    )

    return unsubscribe;
  }, [])
  

  const saveProfile = useCallback(
    async (profile: ProfileInput) => {
      try {
        setProfiles(await window.dns.profiles.save(profile));
        setEditing(undefined);
      } catch (error) {
        showNotice({
          tone: "error",
          text:
            error instanceof Error
              ? error.message
              : "Could not save the profile.",
        });
      }
    },
    [showNotice],
  );

  const deleteProfile = useCallback(
    async (profile: DnsProfile) => {
      const confirmed = window.confirm(
        `Delete “${profile.name}”? This cannot be undone.`,
      );

      if (!confirmed) return;

      try {
        setProfiles(await window.dns.profiles.remove(profile.id));

        setChecks((previous) => {
          const next = { ...previous };
          delete next[profile.id];
          return next;
        });
      } catch (error) {
        showNotice({
          tone: "error",
          text:
            error instanceof Error
              ? error.message
              : "Could not delete the profile.",
        });
      }
    },
    [showNotice],
  );

  const copyDns = useCallback(
    async (value: string) => {
      try {
        await navigator.clipboard.writeText(value);

        showNotice({
          tone: "success",
          text: "DNS address copied to clipboard.",
        });
      } catch {
        showNotice({
          tone: "error",
          text: "Could not copy DNS address.",
        });
      }
    },
    [showNotice],
  );

  return {
    profiles,
    adapters,
    adapterIndex,
    setAdapterIndex,
    selectedAdapter,
    currentDns,
    checks,
    testing,
    applying,
    loading,
    editing,
    setEditing,
    notice,
    setNotice,
    load,
    refreshNetwork,
    testProfile,
    applyProfile,
    resetDns,
    saveProfile,
    activeProfile,
    deleteProfile,
    copyDns,
  };
}
