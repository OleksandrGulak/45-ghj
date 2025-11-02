import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '../redux/slices/usersSlice';

export default function UserProfile() {
  const dispatch = useDispatch();
  const users = useSelector(state => state.users.list);
  const selectedId = useSelector(state => state.users.selectedUserId);
  const user = users.find(u => u.id === selectedId) || null;

  if (!user) return <div style={{ width: 360 }}><em>Select a user to see profile</em></div>;

  const onChangeName = (e) => {
    dispatch(updateUser({ id: user.id, data: { name: e.target.value } }));
  };

  return (
    <div style={{ width: 360 }}>
      <h3>Profile</h3>
      <label>
        Name:
        <input value={user.name} onChange={onChangeName} style={{ width: '100%', padding: 6, marginTop: 6 }} />
      </label>
      <p style={{ marginTop: 8 }}>{user.bio}</p>
    </div>
  );
}
