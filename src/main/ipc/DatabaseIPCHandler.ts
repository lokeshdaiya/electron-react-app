import { ipcMain, IpcMainInvokeEvent } from 'electron';
import { IUserRepository, IPC_CHANNELS, IPCResponse, CreateUserRequest, UpdateUserRequest } from '../../shared/types';

export class DatabaseIPCHandler {
  constructor(private userRepository: IUserRepository) {
    this.registerHandlers();
  }

  private registerHandlers(): void {
    ipcMain.handle(IPC_CHANNELS.DATABASE.GET_USERS, this.handleGetUsers.bind(this));
    ipcMain.handle(IPC_CHANNELS.DATABASE.CREATE_USER, this.handleCreateUser.bind(this));
    ipcMain.handle(IPC_CHANNELS.DATABASE.UPDATE_USER, this.handleUpdateUser.bind(this));
    ipcMain.handle(IPC_CHANNELS.DATABASE.DELETE_USER, this.handleDeleteUser.bind(this));
  }

  private async handleGetUsers(_event: IpcMainInvokeEvent): Promise<IPCResponse> {
    try {
      const users = await this.userRepository.findAll();
      return { success: true, data: users };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  private async handleCreateUser(_event: IpcMainInvokeEvent, userData: CreateUserRequest): Promise<IPCResponse> {
    try {
      const user = await this.userRepository.create(userData);
      return { success: true, data: user };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  private async handleUpdateUser(_event: IpcMainInvokeEvent, userData: UpdateUserRequest): Promise<IPCResponse> {
    try {
      const user = await this.userRepository.update(userData);
      return { success: true, data: user };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  private async handleDeleteUser(_event: IpcMainInvokeEvent, userId: number): Promise<IPCResponse> {
    try {
      const success = await this.userRepository.delete(userId);
      return { success: true, data: success };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  dispose(): void {
    ipcMain.removeHandler(IPC_CHANNELS.DATABASE.GET_USERS);
    ipcMain.removeHandler(IPC_CHANNELS.DATABASE.CREATE_USER);
    ipcMain.removeHandler(IPC_CHANNELS.DATABASE.UPDATE_USER);
    ipcMain.removeHandler(IPC_CHANNELS.DATABASE.DELETE_USER);
  }
}
