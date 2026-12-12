import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import Logo from '../UI/Logo';

export default function TopBar() {
  const { } = useContext(AppContext);
  const [time,   setTime]   = useState(new Date());
  const [coords, setCoords] = useState({ lat: null, lng: null, city: null });

  /* Live clock */
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  /* IP-based geolocation — no permissions needed, purely aesthetic */
  useEffect(() => {
    fetch('https://ipapi.co/json/')
      .then(r => r.json())
      .then(d => setCoords({
        lat:  d.latitude  != null ? Number(d.latitude).toFixed(4)  : '██.████',
        lng:  d.longitude != null ? Number(d.longitude).toFixed(4) : '██.████',
        city: d.city || null,
      }))
      .catch(() => setCoords({ lat: '28.6139', lng: '77.2090', city: 'NEW DELHI' }));
  }, []);

  const hh = String(time.getHours()).padStart(2, '0');
  const mm = String(time.getMinutes()).padStart(2, '0');
  const ss = String(time.getSeconds()).padStart(2, '0');

  return (
    <header className="topbar">
      {/* 3D Torus logo — purely decorative */}
      <div className="topbar-logo">
        <Logo size={38} />
      </div>

      {/* Title */}
      <div className="topbar-title">
        NIKUNJ&nbsp;<span>MIGLANI</span>
      </div>

      {/* Right-side status strip */}
      <div className="topbar-status">
        <span>
          <span className="status-dot" />
          SECURE CONNECTION
        </span>

        <span style={{ color: 'var(--text-dim)', fontSize: 10, letterSpacing: 1 }}>
          ENC: AES-256
        </span>

        {/* IP-sourced coordinates */}
        <span className="topbar-coords">
          <span className="coord-label">LAT</span>
          <span className="coord-val">{coords.lat ?? '···'}</span>
          <span className="coord-sep">·</span>
          <span className="coord-label">LNG</span>
          <span className="coord-val">{coords.lng ?? '···'}</span>
          {coords.city && (
            <span className="coord-city">{coords.city.toUpperCase()}</span>
          )}
        </span>

        <span className="topbar-clock">{hh}:{mm}:{ss}</span>
      </div>
    </header>
  );
}
