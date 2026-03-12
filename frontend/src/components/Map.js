import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import axios from 'axios';
import './Map.css';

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

  const currentUser = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const getPins = async () => {
      try {
        const res = await axios.get('http://localhost:8800/api/pins');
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
      const res = await axios.post('http://localhost:8800/api/pins', newPin);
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
            <div className="popup">
              <span className="popup-title">{p.title}</span>
              <span className="popup-desc">{p.desc}</span>
              <span className="popup-rating">⭐ {p.rating}/5</span>
              <span className="popup-user">By {p.username}</span>
            </div>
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