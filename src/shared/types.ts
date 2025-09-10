// IPC Channel definitions
export const IPC_CHANNELS = {
  DATABASE: {
    GET_USERS: 'database:get-users',
    CREATE_USER: 'database:create-user',
    UPDATE_USER: 'database:update-user',
    DELETE_USER: 'database:delete-user',
  },
  WINDOW: {
    MINIMIZE: 'window:minimize',
    MAXIMIZE: 'window:maximize',
    CLOSE: 'window:close',
  },
} as const;

// Database entities
export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserRequest {
  name: string;
  email: string;
}

export interface UpdateUserRequest {
  id: number;
  name?: string;
  email?: string;
}

// IPC Response types
export interface IPCResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

// Database repository interface
export interface IUserRepository {
  findAll(): Promise<User[]>;
  findById(id: number): Promise<User | null>;
  create(user: CreateUserRequest): Promise<User>;
  update(user: UpdateUserRequest): Promise<User>;
  delete(id: number): Promise<boolean>;
}

// Window manager interface
export interface IWindowManager {
  minimize(): void;
  maximize(): void;
  close(): void;
  isMaximized(): boolean;
}
