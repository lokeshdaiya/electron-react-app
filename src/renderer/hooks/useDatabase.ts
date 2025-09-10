import { useState } from 'react';
import { CreateUserRequest, UpdateUserRequest, IPCResponse } from '@shared/types';

export const useDatabase = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRequest = async <T>(
    request: () => Promise<IPCResponse<T>>
  ): Promise<IPCResponse<T>> => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await request();
      if (!result.success) {
        setError(result.error || 'Unknown error occurred');
      }
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const getUsers = () => handleRequest(() => window.electronAPI.database.getUsers());

  const createUser = (user: CreateUserRequest) => 
    handleRequest(() => window.electronAPI.database.createUser(user));

  const updateUser = (user: UpdateUserRequest) => 
    handleRequest(() => window.electronAPI.database.updateUser(user));

  const deleteUser = (id: number) => 
    handleRequest(() => window.electronAPI.database.deleteUser(id));

  return {
    getUsers,
    createUser,
    updateUser,
    deleteUser,
    loading,
    error,
  };
};
