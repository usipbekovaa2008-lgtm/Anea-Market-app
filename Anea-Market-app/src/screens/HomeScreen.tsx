import { Navigate, useNavigate } from 'react-router-dom';
import { CarrotLogo } from '../components/Icons';
import { useApp } from '../context/AppContext';

export default function HomeScreen() {
  const { state, update } = useApp();
  const navigate = useNavigate();

  if (!state.user) return <Navigate to="/login" replace />;

  const handleLogout = () => {
    update({ user: null });
    navigate('/login');
  };

  return (
    <div className="screen">
      <div className="home-box">
        <CarrotLogo />
        <h1>Сәлем, {state.user.name || state.user.email}!</h1>
        <p className="subtitle">📍 {state.zone}, {state.area}</p>
        <button className="btn" onClick={handleLogout}>Log Out</button>
      </div>
    </div>
  );
}