import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import axios from 'axios';
import './Map.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8800/api';

function LocationMarker({ setNewPlace, setShowPopup }) {
  useMapEvents({
    click(e) {
      setNewPlace({
        lat: e.latlng.lat,
        lng: e.latlng.lng
      });
      setShowPopup(true);
    },
  });
  return null;
}

function Map() {
  const [pins, setPins] = useState([]);
  const [newPlace, setNewPlace] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({ username: '', title: '', desc: '', rating: 0 });
  const [editingPin, setEditingPin] = useState(null);
  const [editFormData, setEditFormData] = useState({ title: '', desc: '', rating: 0 });

  const currentUser = JSON.parse(localStorage.getItem('user'));

  const handleDelete = async (pinId) => {
    if (window.confirm('¿Estás seguro de eliminar este pin?')) {
      try {
        await axios.delete(`${API_URL}/pins/${pinId}`);
        setPins(pins.filter((p) => p._id !== pinId));
      } catch (err) {
        console.log(err);
      }
    }
  };

  const handleEdit = (pin) => {
    setEditingPin(pin);
    setEditFormData({ title: pin.title, desc: pin.desc, rating: pin.rating });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`${API_URL}/pins/${editingPin._id}`, editFormData);
      setPins(pins.map(p => p._id === editingPin._id ? res.data : p));
      setEditingPin(null);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const getPins = async () => {
      try {
        const res = await axios.get(`${API_URL}/pins`);
        setPins(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    getPins();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      alert('Por favor inicia sesión para agregar un pin');
      return;
    }
    const newPin = {
      username: currentUser.username,
      title: formData.title,
      desc: formData.desc,
      rating: formData.rating,
      lat: newPlace.lat,
      long: newPlace.lng,
    };
    try {
      const res = await axios.post(`${API_URL}/pins`, newPin);
      setPins([...pins, res.data]);
      setShowPopup(false);
      setNewPlace(null);
      setFormData({ username: '', title: '', desc: '', rating: 0 });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <MapContainer center={[40.7128, -74.0060]} zoom={5} className="map">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {pins.map((p) => (
        <Marker key={p._id} position={[p.lat, p.long]}>
          <Popup>
            {editingPin && editingPin._id === p._id ? (
              <form onSubmit={handleUpdate} className="popup-form">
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
                <div className="pin-actions">
                  <button type="submit" className="update-pin-btn">Guardar</button>
                  <button type="button" className="cancel-pin-btn" onClick={() => setEditingPin(null)}>Cancelar</button>
                </div>
              </form>
            ) : (
              <div className="popup">
                <span className="popup-title">{p.title}</span>
                <span className="popup-desc">{p.desc}</span>
                <span className="popup-rating">⭐ {p.rating}/5</span>
                <span className="popup-user">By {p.username}</span>
                {currentUser && currentUser.username === p.username && (
                  <div className="pin-actions">
                    <button className="edit-pin-btn" onClick={() => handleEdit(p)}>
                      Editar
                    </button>
                    <button className="delete-pin-btn" onClick={() => handleDelete(p._id)}>
                      Eliminar
                    </button>
                  </div>
                )}
              </div>
            )}
          </Popup>
        </Marker>
      ))}
      {newPlace && (
        <Marker position={[newPlace.lat, newPlace.lng]}>
          <Popup onClose={() => { setShowPopup(false); setNewPlace(null); }}>
            {showPopup && (
              <form onSubmit={handleSubmit} className="popup-form">
                <input
                  type="text"
                  placeholder="Título"
                  required
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
                <textarea
                  placeholder="Descripción"
                  required
                  onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                />
                <input
                  type="number"
                  min="0"
                  max="5"
                  placeholder="Rating (0-5)"
                  required
                  onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                />
                <button type="submit">Agregar Pin</button>
              </form>
            )}
          </Popup>
        </Marker>
      )}
      <LocationMarker setNewPlace={setNewPlace} setShowPopup={setShowPopup} />
    </MapContainer>
  );
}

export default Map;