import { ipcMain, IpcMainInvokeEvent } from 'electron';
import { IWindowManager, IPC_CHANNELS, IPCResponse } from '../../shared/types';

export class WindowIPCHandler {
  constructor(private windowManager: IWindowManager) {
    this.registerHandlers();
  }

  private registerHandlers(): void {
    ipcMain.handle(IPC_CHANNELS.WINDOW.MINIMIZE, this.handleMinimize.bind(this));
    ipcMain.handle(IPC_CHANNELS.WINDOW.MAXIMIZE, this.handleMaximize.bind(this));
    ipcMain.handle(IPC_CHANNELS.WINDOW.CLOSE, this.handleClose.bind(this));
  }

  private async handleMinimize(_event: IpcMainInvokeEvent): Promise<IPCResponse> {
    try {
      this.windowManager.minimize();
      return { success: true };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  private async handleMaximize(_event: IpcMainInvokeEvent): Promise<IPCResponse> {
    try {
      this.windowManager.maximize();
      return { success: true, data: this.windowManager.isMaximized() };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  private async handleClose(_event: IpcMainInvokeEvent): Promise<IPCResponse> {
    try {
      this.windowManager.close();
      return { success: true };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  dispose(): void {
    ipcMain.removeHandler(IPC_CHANNELS.WINDOW.MINIMIZE);
    ipcMain.removeHandler(IPC_CHANNELS.WINDOW.MAXIMIZE);
    ipcMain.removeHandler(IPC_CHANNELS.WINDOW.CLOSE);
  }
}
