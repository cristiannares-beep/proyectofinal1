import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [username, setUsername] = useState('');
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
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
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
        const msg = data.mensaje || data.error || (res.status === 500 ? 'Error del servidor. Revisa que MongoDB esté corriendo y la consola del backend (terminal donde ejecutaste npm start).' : null) || raw || 'Error al registrarse. Comprueba que el backend esté en marcha (puerto 3000).';
        setError(msg);
        return;
      }
      setToken(data.token);
      navigate('/');
    } catch (err) {
      setError('Error de conexión. ¿Está el backend corriendo en http://localhost:3000?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', padding: '2rem', background: '#2d2d2d', borderRadius: 10 }}>
      <h1 style={{ color: '#d4af37', marginBottom: '0.5rem', fontFamily: 'Cinzel, serif' }}>Registro</h1>
      <p style={{ color: '#b0b0b0', marginBottom: '1.5rem' }}>Crea una cuenta</p>
      <form onSubmit={handleSubmit}>
        {error && <p style={{ color: '#ff6b6b', marginBottom: '1rem' }}>{error}</p>}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: 4 }}>Usuario</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required minLength={3} />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: 4 }}>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: 4 }}>Contraseña</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
        </div>
        <button type="submit" disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Registrando...' : 'Registrarse'}
        </button>
      </form>
      <p style={{ marginTop: '1rem', color: '#b0b0b0' }}>
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </div>
  );
}
