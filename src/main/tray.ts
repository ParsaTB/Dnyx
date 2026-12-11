
import {
  app,
  BrowserWindow,
  Menu,
  nativeImage,
  Notification,
  Tray,
} from "electron";

import path from "node:path";

export type TrayActions = {
  disconnectDns: () => Promise<void>;
  flushDnsCache: () => Promise<void>;
};

let tray: Tray | null = null;

/**
 * Resolves assets in both development and packaged environments.
 *
 * Development: <project-root>/assets
 * Production:  <resources>/assets
 */
export function getAssetPath(...segments: string[]): string {
  const basePath = app.isPackaged
    ? process.resourcesPath
    : app.getAppPath();

  return path.join(basePath, "assets", ...segments);
}

/**
 * Displays a native Windows notification.
 */
function notify(
  title: string,
  body: string,
  iconFile?: string,
): void {
  if (!Notification.isSupported()) return;

  const notificationIcon = iconFile
    ? nativeImage.createFromPath(getAssetPath(iconFile))
    : undefined;

  new Notification({
    title,
    body,
    ...(notificationIcon && !notificationIcon.isEmpty()
      ? { icon: notificationIcon }
      : {}),
  }).show();
}

export function createTray(
  getMainWindow: () => BrowserWindow | null,
  actions: TrayActions,
): Tray {
  if (tray && !tray.isDestroyed()) {
    return tray;
  }

  const trayIconPath = getAssetPath("tray-icon.ico");
  const trayImage = nativeImage.createFromPath(trayIconPath);

  if (trayImage.isEmpty()) {
    throw new Error(
      `Dnyx tray icon could not be loaded: ${trayIconPath}`,
    );
  }

  tray = new Tray(trayImage);
  tray.setToolTip("Dnyx DNS Manager");

  const openDashboard = (): void => {
    const window = getMainWindow();

    if (!window || window.isDestroyed()) return;

    if (window.isMinimized()) {
      window.restore();
    }

    if (!window.isVisible()) {
      window.show();
    }

    window.focus();
  };

  const executeAction = async (
    label: string,
    action: () => Promise<void>,
  ): Promise<void> => {
    try {
      await action();

      notify(
        "Dnyx DNS Manager",
        `${label} completed successfully.`,
        "done.png",
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : String(error);

      notify(
        "Dnyx - Operation Failed",
        message,
        "unavailable.png",
      );
    }
  };

  const contextMenu = Menu.buildFromTemplate([
    {
      label: "Open Dashboard",
      click: openDashboard,
    },

    { type: "separator" },

    {
      label: "Disconnect",
      click: () => {
        void executeAction(
          "DNS disconnection",
          actions.disconnectDns,
        );
      },
    },

    {
      label: "Flush DNS Cache",
      click: () => {
        void executeAction(
          "DNS cache flush",
          actions.flushDnsCache,
        );
      },
    },

    { type: "separator" },

    {
      label: "Restart Dnyx",
      click: () => {
        app.relaunch();
        app.exit(0);
      },
    },

    {
      label: "Quit",
      click: () => {
        app.quit();
      },
    },
  ]);

  tray.setContextMenu(contextMenu);
  tray.on("click", openDashboard);

  return tray;
}

/**
 * Explicitly destroys the tray when shutting down.
 */
export function destroyTray(): void {
  if (!tray || tray.isDestroyed()) {
    tray = null;
    return;
  }

  tray.destroy();
  tray = null;
}
