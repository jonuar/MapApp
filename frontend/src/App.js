import React, { useState, useEffect } from 'react';
import Map from './components/Map';
import Auth from './components/Auth';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
  }, []);

  return (
    <div className="App">
      <Map />
      <Auth setCurrentUser={setCurrentUser} />
      {currentUser && (
        <div className="user-info">
          Hola, {currentUser.username}
        </div>
      )}
    </div>
  );
}

export default App;