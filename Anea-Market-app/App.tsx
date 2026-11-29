
import { Routes, Route, Navigate } from 'react-router-dom';

import NumberScreen from './src/screens/NumberScreen';
import VerifyScreen from './src/screens/VerificationScreen';
import LocationScreen from './src/screens/SelectLocationScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import HomeScreen from './src/screens/HomeScreen';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/number" replace />} />
      <Route path="/number" element={<NumberScreen />} />
      <Route path="/verify" element={<VerifyScreen />} />
      <Route path="/location" element={<LocationScreen />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/signup" element={<SignupScreen />} />
      <Route path="/home" element={<HomeScreen />} />
      <Route path="*" element={<Navigate to="/number" replace />} />
    </Routes>
  );
}

