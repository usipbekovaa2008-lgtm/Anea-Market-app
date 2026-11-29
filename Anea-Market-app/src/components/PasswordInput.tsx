import { useState } from 'react';

interface PasswordInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function PasswordInput({ value, onChange }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="input-row">
      <input
        id="password"
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={e => onChange(e.target.value)}
        required
        minLength={6}
      />
      <button
        type="button"
        className="toggle-eye"
        onClick={() => setVisible(v => !v)}
      >
        {visible ? '🙈' : '👁'}
      </button>
    </div>
  );
}