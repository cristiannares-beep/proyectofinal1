import React, { useState, useEffect } from 'react';

export default function Currency() {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('CLP');
  const [amount, setAmount] = useState(1);
  const [result, setResult] = useState(null);
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    fetch('/api/external/rates', { headers })
      .then((res) => {
        if (res.status === 401) return window.location.replace('/login');
        return res.json();
      })
      .then((data) => {
        if (data.rates) setRates(data.rates);
        else setError(data.mensaje || 'Error al cargar tipos de cambio');
      })
      .catch(() => setError('Error de conexión'))
      .finally(() => setLoading(false));
  }, []);

  const convertir = () => {
    setError('');
    setResult(null);
    fetch(`/api/external/convert?from=${from}&to=${to}&amount=${amount}`, { headers })
      .then((r) => r.json())
      .then((data) => {
        if (data.result != null) setResult(data);
        else setError(data.mensaje || 'Error en conversión');
      })
      .catch(() => setError('Error de conexión'));
  };

  if (loading) return <p>Cargando tipos de cambio...</p>;
  if (error && !rates) return <p style={{ color: '#ff6b6b' }}>{error}</p>;

  const monedas = rates ? Object.keys(rates).sort() : [];

  return (
    <div>
      <h1 style={{ color: '#d4af37', marginBottom: '1rem', fontFamily: 'Cinzel, serif' }}>Tipos de cambio</h1>
      <p style={{ color: '#b0b0b0', marginBottom: '1.5rem' }}>
        Integración con API externa para conversión de monedas (útil en sector minería).
      </p>
      <div style={{ background: '#3d3d3d', padding: '1.5rem', borderRadius: 8, marginBottom: '1.5rem' }}>
        <h2 style={{ color: '#f4a460', marginBottom: '1rem', fontSize: '1.1rem' }}>Conversor</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: 4 }}>Monto</label>
            <input type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: 4 }}>De</label>
            <select value={from} onChange={(e) => setFrom(e.target.value)}>
              {monedas.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: 4 }}>A</label>
            <select value={to} onChange={(e) => setTo(e.target.value)}>
              {monedas.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
        </div>
        <button type="button" onClick={convertir}>Convertir</button>
        {result && (
          <p style={{ marginTop: '1rem', color: '#90ee90' }}>
            {result.amount} {result.from} = {result.result} {result.to} (tasa: {result.rate})
          </p>
        )}
      </div>
      {error && <p style={{ color: '#ff6b6b' }}>{error}</p>}
    </div>
  );
}
