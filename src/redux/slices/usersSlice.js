import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [
    { id: 1, name: 'Олександр', bio: 'Frontend dev' },
    { id: 2, name: 'Марія', bio: 'Backend dev' },
    { id: 3, name: 'Іван', bio: 'Designer' },
  ],
  selectedUserId: null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers(state, action) {
      state.list = action.payload;
    },
    addUser(state, action) {
      state.list.push(action.payload);
    },
    removeUser(state, action) {
      state.list = state.list.filter(u => u.id !== action.payload);
      if (state.selectedUserId === action.payload) state.selectedUserId = null;
    },
    selectUser(state, action) {
      state.selectedUserId = action.payload;
    },
    updateUser(state, action) {
      const { id, data } = action.payload;
      const idx = state.list.findIndex(u => u.id === id);
      if (idx !== -1) state.list[idx] = { ...state.list[idx], ...data };
    },
  },
});

export const { setUsers, addUser, removeUser, selectUser, updateUser } = usersSlice.actions;
export default usersSlice.reducer;
