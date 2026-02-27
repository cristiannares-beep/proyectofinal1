import React, { useState, useEffect } from 'react';

const API = '/api/tasks';

export default function Dashboard() {
  const [tareas, setTareas] = useState([]);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('media');
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  const cargar = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}?page=${pagina}&limit=10`, { headers });
      if (res.status === 401) return window.location.replace('/login');
      const data = await res.json();
      setTareas(data.tareas || []);
      setTotal(data.total ?? 0);
      setTotalPaginas(data.totalPaginas ?? 1);
    } catch {
      setMensaje('Error al cargar tareas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, [pagina]);

  const crear = async (e) => {
    e.preventDefault();
    if (!title.trim()) return setMensaje('El título es obligatorio');
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ title: title.trim(), description: description.trim(), priority })
      });
      const data = await res.json();
      if (!res.ok) return setMensaje(data.mensaje || 'Error');
      setTitle('');
      setDescription('');
      setPriority('media');
      setMensaje('Tarea creada');
      cargar();
    } catch {
      setMensaje('Error de conexión');
    }
  };

  const toggle = async (id) => {
    try {
      await fetch(`${API}/${id}/toggle`, { method: 'PATCH', headers });
      cargar();
    } catch {}
  };

  const eliminar = async (id) => {
    if (!window.confirm('¿Eliminar esta tarea?')) return;
    try {
      await fetch(`${API}/${id}`, { method: 'DELETE', headers });
      cargar();
    } catch {}
  };

  return (
    <div>
      <h1 style={{ color: '#d4af37', marginBottom: '1rem', fontFamily: 'Cinzel, serif' }}>Gestión de Tareas</h1>
      {mensaje && <p style={{ marginBottom: '1rem', color: '#90ee90' }}>{mensaje}</p>}
      <form onSubmit={crear} style={{ marginBottom: '1.5rem', padding: '1rem', background: '#3d3d3d', borderRadius: 8 }}>
        <input placeholder="Título" value={title} onChange={(e) => setTitle(e.target.value)} style={{ marginBottom: 8 }} />
        <textarea placeholder="Descripción (opcional)" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} style={{ marginBottom: 8 }} />
        <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ marginBottom: 8 }}>
          <option value="baja">Baja</option>
          <option value="media">Media</option>
          <option value="alta">Alta</option>
        </select>
        <button type="submit">Guardar tarea</button>
      </form>
      {loading ? <p>Cargando...</p> : (
        <>
          <p style={{ color: '#b0b0b0', marginBottom: 8 }}>Total: {total} tareas</p>
          <ul style={{ listStyle: 'none' }}>
            {tareas.map((t) => (
              <li key={t._id} style={{
                background: '#3d3d3d',
                padding: '1rem',
                marginBottom: 8,
                borderRadius: 8,
                borderLeft: `4px solid ${t.completed ? '#2d5016' : '#d4af37'}`
              }}>
                <strong style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>{t.title}</strong>
                {t.description && <p style={{ color: '#b0b0b0', fontSize: '0.9rem', marginTop: 4 }}>{t.description}</p>}
                <div style={{ marginTop: 8, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" onClick={() => toggle(t._id)}>{t.completed ? 'Reabrir' : 'Completar'}</button>
                  <button type="button" onClick={() => eliminar(t._id)} style={{ background: '#8b0000', color: '#fff' }}>Eliminar</button>
                </div>
              </li>
            ))}
          </ul>
          {totalPaginas > 1 && (
            <div style={{ marginTop: '1rem', display: 'flex', gap: 8 }}>
              <button type="button" disabled={pagina <= 1} onClick={() => setPagina((p) => p - 1)}>Anterior</button>
              <span style={{ alignSelf: 'center' }}>Página {pagina} de {totalPaginas}</span>
              <button type="button" disabled={pagina >= totalPaginas} onClick={() => setPagina((p) => p + 1)}>Siguiente</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
