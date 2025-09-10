import { app, BrowserWindow } from 'electron';
import path from 'path';
import { UserRepository } from './database/UserRepository';
import { WindowManager } from './services/WindowManager';
import { DatabaseIPCHandler } from './ipc/DatabaseIPCHandler';
import { WindowIPCHandler } from './ipc/WindowIPCHandler';

class ElectronApp {
  private mainWindow: BrowserWindow | null = null;
  private userRepository: UserRepository | null = null;
  private databaseIPCHandler: DatabaseIPCHandler | null = null;
  private windowIPCHandler: WindowIPCHandler | null = null;

  constructor() {
    this.initializeApp();
  }

  private initializeApp(): void {
    // Handle app events
    app.whenReady().then(() => {
      this.createWindow();
      this.initializeServices();

      app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
          this.createWindow();
        }
      });
    });

    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        this.cleanup();
        app.quit();
      }
    });

    app.on('before-quit', () => {
      this.cleanup();
    });
  }

  private createWindow(): void {
    this.mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        preload: path.join(__dirname, '../preload/preload.js'),
      },
      titleBarStyle: 'hidden',
      titleBarOverlay: {
        color: '#2f3241',
        symbolColor: '#74b1be',
      },
    });

    // Load the app
    if (process.env.NODE_ENV === 'development') {
      this.mainWindow.loadURL('http://localhost:5173');
      this.mainWindow.webContents.openDevTools();
    } else {
      this.mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
    }

    // Handle window closed
    this.mainWindow.on('closed', () => {
      this.mainWindow = null;
    });
  }

  private initializeServices(): void {
    if (!this.mainWindow) return;

    // Initialize database
    this.userRepository = new UserRepository();

    // Initialize services
    const windowManager = new WindowManager(this.mainWindow);

    // Initialize IPC handlers
    this.databaseIPCHandler = new DatabaseIPCHandler(this.userRepository);
    this.windowIPCHandler = new WindowIPCHandler(windowManager);
  }

  private cleanup(): void {
    // Dispose IPC handlers
    if (this.databaseIPCHandler) {
      this.databaseIPCHandler.dispose();
      this.databaseIPCHandler = null;
    }

    if (this.windowIPCHandler) {
      this.windowIPCHandler.dispose();
      this.windowIPCHandler = null;
    }

    // Close database connection
    if (this.userRepository) {
      this.userRepository.close();
      this.userRepository = null;
    }
  }
}

// Create the application instance
new ElectronApp();
