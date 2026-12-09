import { describe, expect, it } from 'vitest'
import { adapterSchema, checkServerSchema, dnsServersSchema, normalizeServers, profileSchema } from './validation'

describe('IPC input validation', () => {
  it('accepts a safe DNS profile', () => expect(profileSchema.parse({ name: 'Home', primary: '1.1.1.1', secondary: '1.0.0.1', accent: 'violet' }).primary).toBe('1.1.1.1'))
  it('rejects command injection and malformed DNS addresses', () => {
    expect(() => checkServerSchema.parse('1.1.1.1; Remove-Item C:\\')).toThrow()
    expect(() => dnsServersSchema.parse(['not-an-ip'])).toThrow()
    expect(() => adapterSchema.parse('12')).toThrow()
  })
  it('removes duplicate DNS resolvers', () => expect(normalizeServers(['1.1.1.1', '1.1.1.1'])).toEqual(['1.1.1.1']))
})
