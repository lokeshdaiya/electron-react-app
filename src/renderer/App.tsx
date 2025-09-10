import React, { useState, useEffect } from 'react';
import { User } from '@shared/types';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import TitleBar from './components/TitleBar';
import { useDatabase } from './hooks/useDatabase';
import './App.css';

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const { getUsers, createUser, updateUser, deleteUser, loading, error } = useDatabase();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const result = await getUsers();
    if (result.success && result.data) {
      setUsers(result.data);
    }
  };

  const handleCreateUser = async (userData: { name: string; email: string }) => {
    const result = await createUser(userData);
    if (result.success) {
      await loadUsers();
      setIsFormVisible(false);
    }
  };

  const handleUpdateUser = async (userData: { id: number; name?: string; email?: string }) => {
    const result = await updateUser(userData);
    if (result.success) {
      await loadUsers();
      setSelectedUser(null);
      setIsFormVisible(false);
    }
  };

  const handleDeleteUser = async (id: number) => {
    const result = await deleteUser(id);
    if (result.success) {
      await loadUsers();
      setSelectedUser(null);
    }
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setIsFormVisible(true);
  };

  const handleCancelForm = () => {
    setSelectedUser(null);
    setIsFormVisible(false);
  };

  return (
    <div className="app">
      <TitleBar />
      <div className="app-content">
        <header className="app-header">
          <h1>User Management</h1>
          <button 
            className="btn btn-primary"
            onClick={() => setIsFormVisible(true)}
            disabled={loading}
          >
            Add User
          </button>
        </header>

        {error && (
          <div className="error-message">
            Error: {error}
          </div>
        )}

        <main className="app-main">
          <UserList 
            users={users}
            onEdit={handleEditUser}
            onDelete={handleDeleteUser}
            loading={loading}
          />

          {isFormVisible && (
            <UserForm
              user={selectedUser}
              onSubmit={selectedUser ? handleUpdateUser : handleCreateUser}
              onCancel={handleCancelForm}
              loading={loading}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
