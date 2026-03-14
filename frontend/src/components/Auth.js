import React, { useState } from 'react';
import axios from 'axios';
import './Auth.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8800/api';

function Auth({ setCurrentUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        const res = await axios.post(`${API_URL}/users/login`, {
          username: formData.username,
          password: formData.password,
        });
        localStorage.setItem('user', JSON.stringify(res.data));
        setCurrentUser(res.data);
      } else {
        const res = await axios.post(`${API_URL}/users/register`, formData);
        localStorage.setItem('user', JSON.stringify({ username: res.data.username, _id: res.data._id }));
        setCurrentUser({ username: res.data.username, _id: res.data._id });
      }
    } catch (err) {
      setError(err.response?.data || 'Error en la solicitud');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setCurrentUser(null);
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{isLogin ? 'Iniciar Sesión' : 'Registrarse'}</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Usuario"
            required
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          />
          {!isLogin && (
            <input
              type="email"
              placeholder="Email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          )}
          <input
            type="password"
            placeholder="Contraseña"
            required
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
          <button type="submit">{isLogin ? 'Entrar' : 'Registrarse'}</button>
        </form>
        <p className="switch-auth" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
        </p>
      </div>
    </div>
  );
}

export default Auth;