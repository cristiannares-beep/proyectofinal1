import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div>
      <header style={{
        background: '#2d2d2d',
        padding: '1rem',
        borderBottom: '2px solid #d4af37',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <nav style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <NavLink to="/" end style={({ isActive }) => ({ color: isActive ? '#d4af37' : '#e0e0e0' })}>
            Tareas
          </NavLink>
          <NavLink to="/currency" style={({ isActive }) => ({ color: isActive ? '#d4af37' : '#e0e0e0' })}>
            Tipos de cambio
          </NavLink>
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: '#b0b0b0', fontSize: '0.9rem' }}>{user?.username}</span>
          <button type="button" onClick={handleLogout}>Cerrar sesión</button>
        </div>
      </header>
      <main className="container" style={{ paddingTop: '1.5rem' }}>
        <Outlet />
      </main>
    </div>
  );
}
