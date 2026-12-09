/// <reference types="vite/client" />
import type { DnsApi } from '../../shared/types'
declare global { interface Window { dns: DnsApi } }
