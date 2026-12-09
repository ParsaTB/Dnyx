import { isIP } from 'node:net'
import { z } from 'zod'

export const DEFAULT_PROFILES = [
  { id: 'cloudflare', name: 'Cloudflare', primary: '1.1.1.1', secondary: '1.0.0.1', accent: 'violet', builtIn: true },
  { id: 'google', name: 'Google Public DNS', primary: '8.8.8.8', secondary: '8.8.4.4', accent: 'cyan', builtIn: true },
  { id: 'quad9', name: 'Quad9', primary: '9.9.9.9', secondary: '149.112.112.112', accent: 'emerald', builtIn: true },
  { id: 'adguard', name: 'AdGuard DNS', primary: '94.140.14.14', secondary: '94.140.15.15', accent: 'amber', builtIn: true },
] as const

const ipAddress = z.string().trim().refine((value) => isIP(value) !== 0, 'Enter a valid IPv4 or IPv6 address')

export const profileSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1).max(48),
  primary: ipAddress,
  secondary: ipAddress.optional().or(z.literal('')),
  accent: z.enum(['violet', 'cyan', 'emerald', 'amber']),
})

export const adapterSchema = z.number().int().positive()
export const dnsServersSchema = z.array(ipAddress).min(1).max(2)
export const checkServerSchema = ipAddress

export function normalizeServers(servers: string[]) {
  return [...new Set(servers.map((server) => server.trim()))]
}
