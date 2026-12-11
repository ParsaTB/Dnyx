import { app, BrowserWindow, ipcMain, shell } from "electron";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { listProfiles, saveCustomProfiles } from "./store";
import {
  adapterSchema,
  checkServerSchema,
  dnsServersSchema,
  normalizeServers,
  profileSchema,
} from "./validation";
import { applyDns, checkDns, getAdapters, resetDns } from "./windows-dns";
import { createTray } from "./tray";
import { flushDnsCache } from "./windows-dns";

let mainWindow: BrowserWindow | null = null;
const isDevelopment = Boolean(process.env.VITE_DEV_SERVER_URL);
const windowIcon = app.isPackaged
  ? path.join(process.resourcesPath, "icon.ico")
  : path.join(app.getAppPath(), "build", "icon.ico");

app.setAppUserModelId("com.parsatb.dnyx");

app.setName("Dnyx");

if (process.platform === "win32") {
  app.setAppUserModelId("com.parsatb.dnyx");
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1240,
    minWidth: 980,
    height: 780,
    minHeight: 640,
    backgroundColor: "#080f1d",
    show: false,

    titleBarStyle: "hidden",
    titleBarOverlay: {
      color: "#080f1d",
      symbolColor: "#b8c0d0",
      height: 29,
    },

    icon: windowIcon,

    webPreferences: {
      preload: path.join(__dirname, "../preload/index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
    },
  });
  // mainWindow.webContents.openDevTools({ mode: "detach" });

  mainWindow.once("ready-to-show", () => mainWindow?.show());

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith(process.env.VITE_DEV_SERVER_URL ?? "file://"))
      event.preventDefault();
  });

  if (isDevelopment) void mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL!);
  else void mainWindow.loadFile(path.join(__dirname, "../../dist/index.html"));
}

function registerIpc() {
  ipcMain.handle("profiles:list", () => listProfiles());

  ipcMain.handle("profiles:save", async (_event, input) => {
    const profile = profileSchema.parse(input);
    const all = await listProfiles();
    const next = {
      ...profile,
      id: profile.id ?? randomUUID(),
      secondary: profile.secondary || undefined,
      builtIn: false,
    };
    const withoutExisting = all.filter(
      (item) => item.id !== next.id && !item.builtIn,
    );
    await saveCustomProfiles([...withoutExisting, next]);
    return listProfiles();
  });

  ipcMain.handle("profiles:remove", async (_event, id: unknown) => {
    const safeId = typeof id === "string" ? id : "";
    const all = await listProfiles();
    const target = all.find((item) => item.id === safeId);
    if (!target || target.builtIn)
      throw new Error("Built-in profiles cannot be removed.");
    await saveCustomProfiles(all.filter((item) => item.id !== safeId));
    return listProfiles();
  });

  ipcMain.handle("network:adapters", () => getAdapters());

  ipcMain.handle("network:check", (_event, server) =>
    checkDns(checkServerSchema.parse(server)),
  );

  ipcMain.handle("network:apply", async (_event, index, servers) => {
    const interfaceIndex = adapterSchema.parse(index);
    const validServers = normalizeServers(dnsServersSchema.parse(servers));
    const adapters = await getAdapters();

    if (!adapters.some((adapter) => adapter.interfaceIndex === interfaceIndex))
      throw new Error("Selected network adapter was not found.");
    try {
      await applyDns(interfaceIndex, validServers);
      return { ok: true, message: "DNS settings applied successfully." };
    } catch {
      return {
        ok: false,
        message:
          "DNS settings were not changed. Administrator permission may have been denied.",
      };
    }
  });

  ipcMain.handle("network:reset", async (_event, index) => {
    const interfaceIndex = adapterSchema.parse(index);
    try {
      await resetDns(interfaceIndex);
      return { ok: true, message: "Automatic DNS has been restored." };
    } catch {
      return {
        ok: false,
        message:
          "DNS settings were not changed. Administrator permission may have been denied.",
      };
    }
  });
}

app.whenReady().then(() => {
  registerIpc();
  createWindow();

  createTray(() => mainWindow, {
    disconnectDns: async () => {
      const adapters = await getAdapters();

      // Find the active adapter responsible for the default route.
      const activeAdapters = adapters.filter(
        (adapter) =>
          adapter.hasDefaultRoute && adapter.status.toLowerCase() === "up",
      );

      if (activeAdapters.length === 0) {
        throw new Error("No active default-route adapter was found.");
      }

      // Avoid changing an arbitrary adapter when the route is ambiguous.
      if (activeAdapters.length > 1) {
        throw new Error(
          "Multiple active default-route adapters found. Please select an adapter from the dashboard.",
        );
      }

      await resetDns(activeAdapters[0].interfaceIndex);

      // Fetch the actual DNS configuration after resetting.
      const updatedAdapters = await getAdapters();

      // Notify the renderer.
      mainWindow?.webContents.send("network:adapters-changed", updatedAdapters);
    },

    flushDnsCache,
  });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
