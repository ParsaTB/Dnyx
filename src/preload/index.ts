import { contextBridge, ipcRenderer } from 'electron'
import type { DnsApi } from '../shared/types'

const api: DnsApi = {
  profiles: {
    list: () => ipcRenderer.invoke('profiles:list'),
    save: (profile) => ipcRenderer.invoke('profiles:save', profile),
    remove: (id) => ipcRenderer.invoke('profiles:remove', id),
  },
  network: {
    adapters: () => ipcRenderer.invoke('network:adapters'),
    apply: (interfaceIndex, servers) => ipcRenderer.invoke('network:apply', interfaceIndex, servers),
    reset: (interfaceIndex) => ipcRenderer.invoke('network:reset', interfaceIndex),
    check: (server) => ipcRenderer.invoke('network:check', server),
  },
}

contextBridge.exposeInMainWorld('dns', api)
