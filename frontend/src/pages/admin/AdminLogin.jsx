import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import './AdminLogin.css';

export default function AdminLogin() {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (pin === '1234') { // Hardcoded PIN for demo
      localStorage.setItem('ramona_admin_auth', 'true');
      navigate('/admin');
    } else {
      setError('PIN incorrecto. Intenta "1234"');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="login-card glass-panel animate-fade-in">
        <div className="login-header">
          <div className="lock-icon">
            <Lock size={32} />
          </div>
          <h2>Acceso Privado</h2>
          <p>RAMONA Admin</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label>Código PIN de acceso</label>
            <input 
              type="password" 
              maxLength="4" 
              value={pin} 
              onChange={e => setPin(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="••••"
              autoFocus
              required
            />
          </div>
          
          {error && <p className="error-message">{error}</p>}
          
          <button type="submit" className="btn btn-primary btn-block">Ingresar</button>
        </form>
      </div>
    </div>
  );
}
