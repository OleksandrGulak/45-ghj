import React from 'react';
import UserList from './components/UserList';
import UserProfile from './components/UserProfile';

function App() {
  return (
    <div style={{
      display: 'flex',
      gap: 24,
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: 48,
      fontFamily: 'sans-serif'
    }}>
      <UserList />
      <UserProfile />
    </div>
  );
}

export default App;
