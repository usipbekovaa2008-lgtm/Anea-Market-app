import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../components/BackButton';
import { useApp } from '../context/AppContext';

export default function VerifyScreen() {
  const { state } = useApp();
  const [code, setCode] = useState<string>('');
  const navigate = useNavigate();

  const handleChange = (value: string) => {
    const digits = value.replace(/\D/g, '');
    setCode(digits);
    if (digits.length === 4) navigate('/location'); // 4 сан терілсе, өзі өтеді
  };

  const handleNext = () => {
    if (code.length !== 4) {
      alert('4 таңбалы кодты енгізіңіз');
      return;
    }
    navigate('/location');
  };

  return (
    <div className="screen">
      <BackButton />
      <h1>Enter your 4-digit code</h1>

      <div className="field">
        <label htmlFor="code">Code</label>
        <div className="input-row">
          <input
            id="code"
            type="text"
            inputMode="numeric"
            maxLength={4}
            placeholder="- - - -"
            style={{ letterSpacing: 12 }}
            value={code}
            onChange={e => handleChange(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      <button
        className="resend link-btn"
        style={{ color: 'var(--green)' }}
        onClick={() => alert(`Код +7${state.phone} нөміріне қайта жіберілді`)}
      >
        Resend Code
      </button>

      <button className="fab" onClick={handleNext}>›</button>
    </div>
  );
}