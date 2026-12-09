# DNS Desk

DNS Desk is a local-first Windows DNS profile manager built with Electron, React, TypeScript, and Tailwind CSS v4.

## Features

- Built-in Cloudflare, Google, Quad9, and AdGuard DNS profiles
- Custom named profiles, stored locally in Electron's user-data directory
- Network-adapter selection and current-DNS visibility
- Resolver-specific DNS lookup and latency test
- Apply a profile or restore automatic DNS through a Windows UAC prompt
- Sandboxed renderer, context-isolated preload bridge, strict IPC validation, and no shell interpolation of user-controlled values

## Development

```powershell
npm install
npm run dev
```

## Validation

```powershell
npm run typecheck
npm test
npm run build
```

`npm run build` emits `dist/` for the renderer and `dist-electron/` for Electron's main/preload code. Run it on Windows: the network implementation uses built-in Windows PowerShell DNS cmdlets.

## Extending safely

- Add user-facing UI in `src/renderer/src/`.
- Add a new capability via the narrow API in `src/preload/index.ts`.
- Validate every IPC payload in `src/main/validation.ts` before it reaches `src/main/` services.
- Keep OS operations in `src/main/windows-dns.ts`; do not expose Node or Electron APIs to the renderer.
