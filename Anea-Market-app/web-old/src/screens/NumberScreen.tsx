import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../components/BackButton';
import { useApp } from '../context/AppContext';

export default function NumberScreen() {
  const { state, update } = useApp();
  const [phone, setPhone] = useState<string>(state.phone);
  const navigate = useNavigate();

  const handleNext = () => {
    if (phone.length !== 10) {
      alert('Нөмірді толық енгізіңіз (10 сан)');
      return;
    }
    update({ phone });
    navigate('/verify');
  };

  return (
    <div className="screen">
      <BackButton />
      <h1>Enter your mobile number</h1>

      <div className="field">
        <label htmlFor="phone">Mobile Number</label>
        <div className="input-row">
          <span>🇰🇿</span>
          <span>+7</span>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            placeholder="700 000 00 00"
            value={phone}
            onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
            autoFocus
          />
        </div>
      </div>

      <button className="fab" onClick={handleNext}>›</button>
    </div>
  );
}
