import { BrowserWindow } from 'electron';
import { IWindowManager } from '../../shared/types';

export class WindowManager implements IWindowManager {
  private window: BrowserWindow;

  constructor(window: BrowserWindow) {
    this.window = window;
  }

  minimize(): void {
    this.window.minimize();
  }

  maximize(): void {
    if (this.window.isMaximized()) {
      this.window.unmaximize();
    } else {
      this.window.maximize();
    }
  }

  close(): void {
    this.window.close();
  }

  isMaximized(): boolean {
    return this.window.isMaximized();
  }
}
