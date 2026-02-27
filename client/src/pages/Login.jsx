import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setToken } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const raw = await res.text();
      let data = {};
      try {
        data = JSON.parse(raw);
      } catch {
        if (!res.ok) setError(raw || `Error del servidor (${res.status})`);
        else setError('Respuesta inválida del servidor');
        return;
      }
      if (!res.ok) {
        setError(data.mensaje || data.error || raw || 'Error al iniciar sesión.');
        return;
      }
      setToken(data.token);
      navigate('/');
    } catch {
      setError('Error de conexión. ¿Está el backend corriendo en http://localhost:3000?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', padding: '2rem', background: '#2d2d2d', borderRadius: 10 }}>
      <h1 style={{ color: '#d4af37', marginBottom: '0.5rem', fontFamily: 'Cinzel, serif' }}>Panel de Minería</h1>
      <p style={{ color: '#b0b0b0', marginBottom: '1.5rem' }}>Inicia sesión para continuar</p>
      <form onSubmit={handleSubmit}>
        {error && <p style={{ color: '#ff6b6b', marginBottom: '1rem' }}>{error}</p>}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: 4 }}>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: 4 }}>Contraseña</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Entrando...' : 'Iniciar sesión'}
        </button>
      </form>
      <p style={{ marginTop: '1rem', color: '#b0b0b0' }}>
        ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
      </p>
    </div>
  );
}
