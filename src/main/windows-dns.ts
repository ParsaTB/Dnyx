import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { DnsCheck, NetworkAdapter } from "../shared/types";

const execFileAsync = promisify(execFile);
const powershell = "powershell.exe";

async function runPowerShell(script: string, timeout = 12_000) {
  const { stdout } = await execFileAsync(
    powershell,
    [
      "-NoProfile",
      "-NonInteractive",
      "-ExecutionPolicy",
      "Bypass",
      "-Command",
      script,
    ],
    { windowsHide: true, timeout, maxBuffer: 1024 * 1024 },
  );
  return stdout.trim();
}

function parseJson<T>(value: string): T {
  if (!value) return [] as T;
  return JSON.parse(value) as T;
}

export async function getAdapters(): Promise<NetworkAdapter[]> {
  const script = `
    $defaultRouteIndexes = @(
      Get-NetRoute \`
        -AddressFamily IPv4 \`
        -DestinationPrefix '0.0.0.0/0' \`
        -PolicyStore ActiveStore \`
        -ErrorAction SilentlyContinue |
      Select-Object -ExpandProperty InterfaceIndex -Unique
    )

    $adapters = Get-NetAdapter |
      Where-Object { $_.Status -ne 'Disabled' }

    $result = foreach ($adapter in $adapters) {
      $dns = @(
        Get-DnsClientServerAddress \`
          -InterfaceIndex $adapter.ifIndex \`
          -AddressFamily IPv4 \`
          -ErrorAction SilentlyContinue |
        ForEach-Object { $_.ServerAddresses }
      )

      [pscustomobject]@{
        interfaceIndex = [int]$adapter.ifIndex
        name = $adapter.Name
        status = $adapter.Status.ToString()
        dnsServers = @($dns)
        hasDefaultRoute = [bool](
          $defaultRouteIndexes -contains [int]$adapter.ifIndex
        )
      }
    }

    ConvertTo-Json -InputObject @($result) -Compress -Depth 3
  `;

  const raw = await runPowerShell(script);

  const parsed = parseJson<NetworkAdapter[] | NetworkAdapter>(raw);

  return (Array.isArray(parsed) ? parsed : [parsed]).filter((adapter) =>
    Number.isInteger(adapter.interfaceIndex),
  );
}

function psLiteral(value: string) {
  return `'${value.replace(/'/g, "''")}'`;
}

async function runElevated(
  action: "apply" | "reset",
  interfaceIndex: number,
  servers: string[] = [],
) {
  const serverLiteral = servers.map(psLiteral).join(",");
  const command =
    action === "apply"
      ? `Set-DnsClientServerAddress -InterfaceIndex ${interfaceIndex} -ServerAddresses @(${serverLiteral}) -ErrorAction Stop`
      : `Set-DnsClientServerAddress -InterfaceIndex ${interfaceIndex} -ResetServerAddresses -ErrorAction Stop`;
  const script = `$p = Start-Process -FilePath 'powershell.exe' -Verb RunAs -Wait -PassThru -WindowStyle Hidden -ArgumentList @('-NoProfile','-NonInteractive','-ExecutionPolicy','Bypass','-Command',${psLiteral(command)}); if ($p.ExitCode -ne 0) { exit $p.ExitCode }`;
  await runPowerShell(script, 30_000);
}

export async function applyDns(interfaceIndex: number, servers: string[]) {
  await runElevated("apply", interfaceIndex, servers);
}

export async function resetDns(interfaceIndex: number) {
  await runElevated("reset", interfaceIndex);
}

export async function flushDnsCache() {
  const script = `Clear-DnsClientCache -ErrorAction Stop`;
  
  await runPowerShell(script, 8_000);
}

export async function checkDns(server: string): Promise<DnsCheck> {
  const script = `$ErrorActionPreference = 'Stop'; $watch = [Diagnostics.Stopwatch]::StartNew(); try { Resolve-DnsName -Name 'google.com' -Server ${psLiteral(server)} -Type A -DnsOnly -QuickTimeout -ErrorAction Stop | Out-Null; $watch.Stop(); @{ reachable = $true; latencyMs = [math]::Round($watch.Elapsed.TotalMilliseconds); message = 'Resolver answered successfully' } | ConvertTo-Json -Compress } catch { $watch.Stop(); @{ reachable = $false; message = $_.Exception.Message } | ConvertTo-Json -Compress }`;
  try {
    const raw = await runPowerShell(script, 8_000);
    const result = parseJson<Omit<DnsCheck, "server">>(raw);
    return { server, ...result };
  } catch {
    return {
      server,
      reachable: false,
      message: "Timed out before the resolver replied",
    };
  }
}
