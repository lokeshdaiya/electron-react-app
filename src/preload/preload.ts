import { contextBridge, ipcRenderer } from 'electron';
import { IPC_CHANNELS, IPCResponse, User, CreateUserRequest, UpdateUserRequest } from '@shared/types';

// Define the API that will be exposed to the renderer process
export interface ElectronAPI {
  database: {
    getUsers(): Promise<IPCResponse<User[]>>;
    createUser(user: CreateUserRequest): Promise<IPCResponse<User>>;
    updateUser(user: UpdateUserRequest): Promise<IPCResponse<User>>;
    deleteUser(id: number): Promise<IPCResponse<boolean>>;
  };
  window: {
    minimize(): Promise<IPCResponse>;
    maximize(): Promise<IPCResponse<boolean>>;
    close(): Promise<IPCResponse>;
  };
}

// Create the API object
const electronAPI: ElectronAPI = {
  database: {
    getUsers: () => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.GET_USERS),
    createUser: (user: CreateUserRequest) => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.CREATE_USER, user),
    updateUser: (user: UpdateUserRequest) => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.UPDATE_USER, user),
    deleteUser: (id: number) => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.DELETE_USER, id),
  },
  window: {
    minimize: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.MINIMIZE),
    maximize: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.MAXIMIZE),
    close: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.CLOSE),
  },
};

// Expose the API to the renderer process
try {
  contextBridge.exposeInMainWorld('electronAPI', electronAPI);
  console.log('ElectronAPI exposed successfully');
} catch (error) {
  console.error('Failed to expose ElectronAPI:', error);
}

// Type declaration for the global window object
declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
