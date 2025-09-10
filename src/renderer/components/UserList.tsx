import React from 'react';
import { User } from '@shared/types';
import './UserList.css';

interface UserListProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
  loading: boolean;
}

const UserList: React.FC<UserListProps> = ({ users, onEdit, onDelete, loading }) => {
  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (users.length === 0) {
    return <div className="empty-state">No users found. Create your first user!</div>;
  }

  return (
    <div className="user-list">
      <h2>Users</h2>
      <div className="user-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-info">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <small>Created: {new Date(user.createdAt).toLocaleDateString()}</small>
            </div>
            <div className="user-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => onEdit(user)}
                disabled={loading}
              >
                Edit
              </button>
              <button 
                className="btn btn-danger"
                onClick={() => onDelete(user.id)}
                disabled={loading}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
