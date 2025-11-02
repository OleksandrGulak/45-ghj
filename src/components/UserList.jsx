import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectUser, removeUser } from '../redux/slices/usersSlice';

export default function UserList() {
  const dispatch = useDispatch();
  const users = useSelector(state => state.users.list);
  const selectedId = useSelector(state => state.users.selectedUserId);

  if (!users || users.length === 0) return <p>No users</p>;

  return (
    <div style={{ width: 360 }}>
      <h3>Users</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {users.map(u => (
          <li key={u.id} style={{
            padding: '8px',
            marginBottom: '6px',
            background: u.id === selectedId ? '#e6f7ff' : '#fff',
            border: '1px solid #ddd',
            borderRadius: 6,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div onClick={() => dispatch(selectUser(u.id))} style={{ cursor: 'pointer' }}>
              <strong>{u.name}</strong>
              <div style={{ fontSize: 12, color: '#666' }}>{u.bio}</div>
            </div>
            <div>
              <button onClick={() => dispatch(removeUser(u.id))} style={{ marginLeft: 8 }}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
