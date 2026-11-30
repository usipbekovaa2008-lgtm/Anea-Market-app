import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../components/BackButton';
import { MapIllustration } from '../components/Icons';
import { useApp } from '../context/AppContext';
import { areas } from '../data/areas';

export default function LocationScreen() {
  const { state, update } = useApp();
  const [zone, setZone] = useState<string>(state.zone);
  const [area, setArea] = useState<string>(state.area);
  const navigate = useNavigate();

  const handleZoneChange = (value: string) => {
    setZone(value);
    setArea(''); // қала ауысса, ауданды тазалаймыз
  };

  const handleSubmit = () => {
    if (!area) {
      alert('Ауданды таңдаңыз');
      return;
    }
    update({ zone, area });
    navigate('/login');
  };

  return (
    <div className="screen">
      <BackButton />
      <MapIllustration />

      <div className="center">
        <h1 style={{ marginTop: 40 }}>Select Your Location</h1>
        <p className="subtitle">
          Switch on your location to stay in tune with what's happening in your area
        </p>
      </div>

      <div className="field">
        <label htmlFor="zone">Your Zone</label>
        <div className="input-row">
          <select id="zone" value={zone} onChange={e => handleZoneChange(e.target.value)}>
            {Object.keys(areas).map(z => (
              <option key={z} value={z}>{z}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="area">Your Area</label>
        <div className="input-row">
          <select id="area" value={area} onChange={e => setArea(e.target.value)}>
            <option value="" disabled>Types of your area</option>
            {(areas[zone] ?? []).map(a => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
      </div>

      <button className="btn" style={{ marginTop: 50 }} onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
}