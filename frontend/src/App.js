import React, { useState, useEffect } from 'react';
import Map from './components/Map';
import Auth from './components/Auth';
import UserProfile from './components/UserProfile';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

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
          <button
            className="profile-btn"
            onClick={() => setShowProfile(true)}
          >
            Mi Perfil
          </button>
          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem('user');
              setCurrentUser(null);
            }}
          >
            Cerrar Sesión
          </button>
        </div>
      )}
      {showProfile && currentUser && (
        <UserProfile
          currentUser={currentUser}
          onClose={() => setShowProfile(false)}
        />
      )}
    </div>
  );
}

export default App;