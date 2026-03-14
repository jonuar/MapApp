import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserProfile.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8800/api';

function UserProfile({ currentUser, onClose, onDeletePin }) {
  const [userPins, setUserPins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPin, setEditingPin] = useState(null);
  const [editFormData, setEditFormData] = useState({ title: '', desc: '', rating: 0 });

  const handleEdit = (pin) => {
    setEditingPin(pin);
    setEditFormData({ title: pin.title, desc: pin.desc, rating: pin.rating });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`${API_URL}/pins/${editingPin._id}`, editFormData);
      setUserPins(userPins.map(p => p._id === editingPin._id ? res.data : p));
      setEditingPin(null);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const getUserPins = async () => {
      try {
        const res = await axios.get(`${API_URL}/pins`);
        const filtered = res.data.filter(pin => pin.username === currentUser.username);
        setUserPins(filtered);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    };
    getUserPins();
  }, [currentUser.username]);

  const handleDelete = async (pinId) => {
    if (window.confirm('¿Estás seguro de eliminar este pin?')) {
      try {
        await axios.delete(`${API_URL}/pins/${pinId}`);
        setUserPins(userPins.filter((p) => p._id !== pinId));
        if (onDeletePin) onDeletePin(pinId);
      } catch (err) {
        console.log(err);
      }
    }
  };

  return (
    <div className="profile-overlay">
      <div className="profile-modal">
        <button className="close-profile" onClick={onClose}>&times;</button>
        <div className="profile-header">
          <div className="profile-avatar">
            {currentUser.username.charAt(0).toUpperCase()}
          </div>
          <h2>{currentUser.username}</h2>
          <p className="profile-stats">{userPins.length} lugares guardados</p>
        </div>
        <div className="profile-pins">
          <h3>Mis Lugares</h3>
          {loading ? (
            <p>Cargando...</p>
          ) : userPins.length === 0 ? (
            <p className="no-pins">No has agregado lugares aún</p>
          ) : (
            <div className="pins-grid">
              {userPins.map((pin) => (
                <div key={pin._id} className="pin-card">
                  {editingPin && editingPin._id === pin._id ? (
                    <form onSubmit={handleUpdate} className="profile-edit-form">
                      <input
                        type="text"
                        placeholder="Título"
                        value={editFormData.title}
                        required
                        onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                      />
                      <textarea
                        placeholder="Descripción"
                        value={editFormData.desc}
                        required
                        onChange={(e) => setEditFormData({ ...editFormData, desc: e.target.value })}
                      />
                      <input
                        type="number"
                        min="0"
                        max="5"
                        placeholder="Rating (0-5)"
                        value={editFormData.rating}
                        required
                        onChange={(e) => setEditFormData({ ...editFormData, rating: e.target.value })}
                      />
                      <div className="profile-pin-actions">
                        <button type="submit" className="update-pin-btn">Guardar</button>
                        <button type="button" className="cancel-pin-btn" onClick={() => setEditingPin(null)}>Cancelar</button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="pin-card-content">
                        <h4>{pin.title}</h4>
                        <p>{pin.desc}</p>
                        <span className="pin-rating">⭐ {pin.rating}/5</span>
                      </div>
                      <div className="profile-pin-actions">
                        <button
                          className="edit-pin-card"
                          onClick={() => handleEdit(pin)}
                        >
                          Editar
                        </button>
                        <button
                          className="delete-pin-card"
                          onClick={() => handleDelete(pin._id)}
                        >
                          Eliminar
                        </button>
                       </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserProfile;