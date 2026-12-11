 <div align="center">
  <img src="./build/icon.ico" width="96" alt="Dnyx logo" />

  # Dnyx

  **A simple, local-first DNS manager for Windows.**

  Manage DNS profiles, test resolvers, and control your network settings — all from one clean desktop app.

  ![Windows](https://img.shields.io/badge/Platform-Windows-0078D4?logo=windows&logoColor=white)
  ![Electron](https://img.shields.io/badge/Electron-37-47848F?logo=electron&logoColor=white)
  ![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
</div>

---

## Preview

![Dnyx dashboard preview](https://i.imageupload.app/e6ff7d347198a9f5f42c.png)

## Features

- **DNS Profiles** — Switch between trusted providers like Cloudflare, Google, Quad9, and AdGuard.
- **Custom Profiles** — Create, edit, and manage your own DNS configurations.
- **Network Management** — View available network adapters and their current DNS settings.
- **DNS Testing** — Check resolver availability and measure response latency.
- **One-click Switching** — Apply a DNS profile or restore automatic DNS settings.
- **System Tray** — Access essential controls without opening the dashboard.
- **Quick Actions** — Disconnect DNS, flush the DNS cache, restart, or quit directly from the tray.
- **Local-first** — Profile data is stored locally on your device.

## Built With

- [Electron](https://www.electronjs.org/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Vite](https://vite.dev/)

## Getting Started

### Requirements

- Windows 10 or later
- Node.js 22+
- pnpm

### Development

```bash
git clone https://github.com/ParsaTB/Dnyx.git
cd Dnyx

pnpm install
pnpm dev
```

### Build

```bash
pnpm build
```

To create a Windows installer:

```bash
pnpm dist:win
```

The application uses native Windows PowerShell networking commands, so DNS operations are designed for Windows.

## License

No license has been specified yet.
