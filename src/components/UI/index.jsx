import React, { useContext } from 'react';
import ReactDOM from 'react-dom';
import { AppContext } from '../../context/AppContext';

// ── REDACTED TEXT ─────────────────────────────────────────────
export function Redacted({ children, always = false }) {
  const { revealMode } = useContext(AppContext);
  const revealed = always ? revealMode : false;
  return (
    <span className={`redact${revealed ? ' revealed' : ''}`}>
      {children}
    </span>
  );
}

// ── REVEAL TOGGLE ─────────────────────────────────────────────
export function RevealToggle() {
  const { revealMode, toggleReveal } = useContext(AppContext);
  return (
    <button
      className={`reveal-toggle${revealMode ? ' active' : ''}`}
      onClick={toggleReveal}
      title="Toggle classified information visibility"
    >
      <span className="toggle-dot" />
      {revealMode ? 'READABLE MODE: ON' : 'READABLE MODE: OFF'}
    </button>
  );
}

// ── MODAL WINDOW — portaled to document.body ──────────────────
// This ensures it always covers the FULL viewport including topbar/sidebar.
export function Modal({ title, onClose, children }) {
  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  React.useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    // Prevent body scroll while modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const modal = (
    <div className="modal-overlay" onClick={handleBackdrop}>
      <div className="modal-window" role="dialog" aria-modal="true">
        <div className="modal-titlebar">
          <span className="modal-titlebar-label">{title}</span>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );

  // Portal → renders directly under <body>, above everything
  return ReactDOM.createPortal(modal, document.body);
}

// ── SECTION HEADER ────────────────────────────────────────────
export function SectionHeader({ tag, title, subtitle }) {
  return (
    <div className="section-header">
      {tag && <div className="section-tag">{tag}</div>}
      <h1 className="section-title glow">{title}</h1>
      {subtitle && <div className="section-subtitle">{subtitle}</div>}
    </div>
  );
}

// ── LOADING INDICATOR ─────────────────────────────────────────
export function Loading({ label = 'RETRIEVING DATA' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-dim)', fontSize: 12, letterSpacing: 2 }}>
      <div className="loading-dots">
        <span /><span /><span />
      </div>
      {label}
    </div>
  );
}

// ── STAMP ─────────────────────────────────────────────────────
export function ClassifiedStamp({ text = 'CLASSIFIED' }) {
  return <span className="classified-stamp">{text}</span>;
}

// ── TECH TAGS ─────────────────────────────────────────────────
export function TechTag({ name }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 8px',
      border: '1px solid var(--border)',
      fontSize: 10,
      color: 'var(--text-dim)',
      letterSpacing: 1,
      marginRight: 4,
      marginBottom: 4,
    }}>
      {name}
    </span>
  );
}

// ── STATUS BADGE ──────────────────────────────────────────────
export function StatusBadge({ status }) {
  const colors = {
    COMPLETE:   { bg: 'rgba(0,255,65,0.1)', border: 'var(--green-dim)', text: 'var(--green-mid)' },
    ACTIVE:     { bg: 'rgba(255,179,0,0.1)', border: 'var(--amber-dim)', text: 'var(--amber)' },
    RESTRICTED: { bg: 'rgba(255,51,0,0.1)', border: 'var(--red-dim)', text: 'var(--red-accent)' },
  };
  const style = colors[status] ?? colors.COMPLETE;
  return (
    <span style={{
      fontSize: 10,
      letterSpacing: 2,
      padding: '2px 8px',
      border: `1px solid ${style.border}`,
      color: style.text,
      background: style.bg,
    }}>
      {status}
    </span>
  );
}
