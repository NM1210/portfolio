import React, { useState, useCallback, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { CERTIFICATIONS } from '../../data/portfolio';
import { SectionHeader } from '../UI';

const resolvePdfSrc = (src) => {
  if (!src) return src;
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/')) {
    return src;
  }
  return `${process.env.PUBLIC_URL}/${src}`;
};

// ─────────────────────────────────────────────────────────
// PdfCanvas — renders PDF page to <canvas> via PDF.js
// No browser chrome, pixel-perfect, perfectly fits its box
// ─────────────────────────────────────────────────────────
function PdfCanvas({ src, className, style, onClick }) {
  const canvasRef = useRef(null);
  const renderRef = useRef(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!src) return;
    const lib = window.pdfjsLib;
    if (!lib) { setError(true); return; }

    setError(false);
    let cancelled = false;

    lib.getDocument({ url: src }).promise
      .then(pdf => pdf.getPage(1))
      .then(page => {
        if (cancelled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const container = canvas.parentElement;
        const cw = container?.clientWidth  || 600;
        const ch = container?.clientHeight || 400;

        const baseVp   = page.getViewport({ scale: 1 });
        const scaleX   = cw / baseVp.width;
        const scaleY   = ch / baseVp.height;
        const scale    = Math.min(scaleX, scaleY);
        const viewport = page.getViewport({ scale });

        const dpr = window.devicePixelRatio || 1;
        canvas.width  = viewport.width  * dpr;
        canvas.height = viewport.height * dpr;
        canvas.style.width  = viewport.width  + 'px';
        canvas.style.height = viewport.height + 'px';

        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);

        if (renderRef.current) renderRef.current.cancel();
        renderRef.current = page.render({ canvasContext: ctx, viewport });
      })
      .catch(() => { if (!cancelled) setError(true); });

    return () => { cancelled = true; };
  }, [src]);

  if (error) {
    return (
      <div className={`cert-canvas-error ${className || ''}`} style={style}>
        ⚠ PDF UNAVAILABLE
      </div>
    );
  }

  return (
    <div className={`cert-canvas-wrap ${className || ''}`} style={style} onClick={onClick}>
      <canvas ref={canvasRef} className="cert-canvas" />
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// FullscreenCert — canvas render, zero browser PDF UI
// Only ✕ button, closes on Escape or backdrop click
// ─────────────────────────────────────────────────────────
function FullscreenCert({ cert, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return ReactDOM.createPortal(
    <div
      className="cert-fullscreen-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="cert-fullscreen-window">
        <div className="cert-fullscreen-bar">
          <span className="cert-fullscreen-title">
            ◈ {cert.name.toUpperCase()} — {cert.issuer.toUpperCase()}
          </span>
          <button className="cert-fullscreen-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="cert-fullscreen-body">
          {cert.pdf ? (
            <PdfCanvas src={resolvePdfSrc(cert.pdf)} className="cert-fullscreen-canvas" />
          ) : (
            <div className="cert-fullscreen-nofile">
              <span style={{ fontSize: 64 }}>{cert.icon}</span>
              <p>NO DOCUMENT ON RECORD</p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

// ─────────────────────────────────────────────────────────
// DetailRow helper
// ─────────────────────────────────────────────────────────
function DetailRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="cert-detail-row">
      <span className="cert-detail-key">{label}</span>
      <span className="cert-detail-val">{value}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// MAIN COMPONENT — 4-quadrant layout:
//   top-left: card grid  | right: preview (spans rows)
//   bot-left: details    | right: (preview continues)
// ─────────────────────────────────────────────────────────
export default function Certifications() {
  const [selected,   setSelected]   = useState(CERTIFICATIONS[0] ?? null);
  const [fullscreen, setFullscreen] = useState(false);

  const handleCardClick = useCallback((cert) => {
    setSelected(cert);
  }, []);

  return (
    <div className="section-fade-in">
      <SectionHeader
        tag="F-05 // AUTHORIZATION RECORDS"
        title="CLEARANCES"
        subtitle={`${CERTIFICATIONS.length} CREDENTIALS ON RECORD — SELECT TO INSPECT`}
      />

      {CERTIFICATIONS.length === 0 ? (
        <div className="cert-empty">
          <div style={{ fontSize: 36 }}>🔒</div>
          <div style={{ marginTop: 12, letterSpacing: 2 }}>NO CLEARANCES ON RECORD</div>
        </div>
      ) : (
        <div className="cert-quadrant-layout">

          {/* Q1 top-left: card grid */}
          <div className="cert-q-cards">
            <div className="cert-card-grid">
              {CERTIFICATIONS.map(cert => (
                <button
                  key={cert.id}
                  className={`cert-card-item${selected?.id === cert.id ? ' active' : ''}`}
                  onClick={() => handleCardClick(cert)}
                  aria-label={`Inspect ${cert.name}`}
                >
                  <div className="cert-card-thumb">
                    {cert.pdf ? (
                      <PdfCanvas src={resolvePdfSrc(cert.pdf)} className="cert-card-canvas" />
                    ) : (
                      <div className="cert-thumb-placeholder">
                        <span style={{ fontSize: 32 }}>{cert.icon}</span>
                      </div>
                    )}
                  </div>
                  <div className="cert-card-label">{cert.name}</div>
                  <div className="cert-card-issuer">{cert.issuer}</div>
                  <div className="cert-card-date">{cert.date}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Q2+Q4 right: preview spanning both rows */}
          <div className="cert-q-preview">
            <div className="cert-preview-label">
              ◈ DOCUMENT PREVIEW — CLICK TO EXPAND
            </div>
            {selected?.pdf ? (
              <PdfCanvas
                src={resolvePdfSrc(selected.pdf)}
                className="cert-preview-canvas"
                onClick={() => setFullscreen(true)}
                style={{ cursor: 'zoom-in' }}
              />
            ) : (
              <div className="cert-preview-nofile">
                <span style={{ fontSize: 48 }}>{selected?.icon}</span>
                <p>NO PDF ON RECORD</p>
                <small>Place file at <code>public/certs/</code></small>
              </div>
            )}
          </div>

          {/* Q3 bottom-left: details */}
          <div className="cert-q-details">
            {selected && (
              <>
                <div className="cert-details-grid">
                  <DetailRow label="CERTIFICATION"     value={selected.name} />
                  <DetailRow label="ISSUING AUTHORITY" value={selected.issuer} />
                  <DetailRow label="DATE ISSUED"       value={selected.date} />
                  <DetailRow label="CREDENTIAL ID"     value={selected.credentialId} />
                </div>
                {selected.description && (
                  <p className="cert-description">{selected.description}</p>
                )}
                {selected.verifyUrl && (
                  <a
                    href={selected.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-verify-link"
                  >▶ VERIFY CREDENTIAL</a>
                )}
              </>
            )}
          </div>

        </div>
      )}

      {fullscreen && selected && (
        <FullscreenCert cert={selected} onClose={() => setFullscreen(false)} />
      )}
    </div>
  );
}