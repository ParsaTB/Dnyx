import { app } from 'electron'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { DnsProfile } from '../shared/types'
import { DEFAULT_PROFILES, profileSchema } from './validation'

const profilePath = () => path.join(app.getPath('userData'), 'profiles.json')

async function writeAtomic(filePath: string, value: unknown) {
  await mkdir(path.dirname(filePath), { recursive: true })
  const temporary = `${filePath}.tmp`
  await writeFile(temporary, JSON.stringify(value, null, 2), { encoding: 'utf8', mode: 0o600 })
  await rename(temporary, filePath)
}


export async function listProfiles(): Promise<DnsProfile[]> {
  try {
    const raw = await readFile(profilePath(), 'utf8')
    const parsed: unknown = JSON.parse(raw)

    if (!Array.isArray(parsed)) {
      throw new Error('Malformed profile file')
    }

    const customProfiles = parsed.map((item): DnsProfile => {
      const validated = profileSchema.parse(item)

      if (!validated.id) {
        throw new Error('Profile is missing an identifier')
      }

      return {
        ...validated,
        id: validated.id,
        secondary: validated.secondary || undefined,
        builtIn: false,
      }
    })

    return [...DEFAULT_PROFILES, ...customProfiles]
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return [...DEFAULT_PROFILES]
    }

    throw new Error(
      'Profile data could not be read. Remove or repair profiles.json to continue.'
    )
  }
}


export async function saveCustomProfiles(profiles: DnsProfile[]) {
  await writeAtomic(profilePath(), profiles.filter((profile) => !profile.builtIn))
}
