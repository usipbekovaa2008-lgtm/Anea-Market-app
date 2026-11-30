import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CarrotLogo } from '../components/Icons';
import PasswordInput from '../components/PasswordInput';
import { useApp } from '../context/AppContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignupScreen() {
  const { update } = useApp();
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const navigate = useNavigate();

  const emailValid = EMAIL_REGEX.test(email);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    update({ user: { name: username, email } });
    navigate('/home');
  };

  return (
    <div className="screen">
      <CarrotLogo />
      <h1 style={{ marginTop: 90 }}>Sign Up</h1>
      <p className="subtitle">Enter your credentials to continue</p>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="username">Username</label>
          <div className="input-row">
            <input
              id="username"
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <div className="input-row">
            <input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <span className="check" style={{ visibility: emailValid ? 'visible' : 'hidden' }}>
              ✓
            </span>
          </div>
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <PasswordInput value={password} onChange={setPassword} />
        </div>

        <p className="terms">
          By continuing you agree to our <a href="#">Terms of Service</a> and{' '}
          <a href="#">Privacy Policy</a>.
        </p>

        <button type="submit" className="btn">Sign Up</button>
      </form>

      <p className="bottom-text">
        Already have an account? <Link to="/login">Log In</Link>
      </p>
    </div>
  );
}