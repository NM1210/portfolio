import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../../data/portfolio';
import { SectionHeader } from '../UI';

const PHOTO_RADIUS = 150;

// Swap these two paths if the layers appear reversed in your browser.
// The overlay image is visible by default.
// The base image only appears inside the hover circle.
const OVERLAY_IMAGE = '/yellow.png';
const BASE_IMAGE = '/photo.jpg';

const INFO_ROWS = [
  { key: 'OPERATIVE ID', value: PROFILE.codename },
  { key: 'FULL NAME', value: PROFILE.name },
  { key: 'DESIGNATION', value: PROFILE.designation },
  { key: 'CLEARANCE', value: PROFILE.clearanceLevel },
  { key: 'STATUS', value: PROFILE.status },
  { key: 'LOCATION', value: PROFILE.location },
  { key: 'EMAIL', value: PROFILE.email },
  { key: 'DATE OF BIRTH', value: PROFILE.dob },
  { key: 'ACTIVE FOR', value: PROFILE.yearsActive },
];

const BIO_REDACTIONS = [
  'Java',
  'Spring Boot',
  'Spring-Boot',
  'microservices',
  'SQL platforms',
  'cloud-native architecture',
  'distributed system design',
  'production-grade',
  'clean architecture',
  'MagicEdTech',
  'mission-critical',
  'high-velocity',
];

function splitName(fullName) {
  const parts = String(fullName || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length <= 1) {
    return { firstName: parts[0] || '', lastName: '' };
  }

  const lastName = parts.pop();
  return {
    firstName: parts.join(' '),
    lastName,
  };
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function RedactedPhrase({ word, radius = 100 }) {
  const wordRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!wordRef.current) return;

      const rect = wordRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      wordRef.current.style.setProperty('--mouse-x', `${x}px`);
      wordRef.current.style.setProperty('--mouse-y', `${y}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <span
      ref={wordRef}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        position: 'relative',
        margin: '0 2px',
        isolation: 'isolate',
        overflow: 'hidden',
        whiteSpace: 'pre-wrap',
        lineHeight: '1',
        verticalAlign: 'baseline',
        ['--radius']: `${radius}px`,
        ['--mouse-x']: '-9999px',
        ['--mouse-y']: '-9999px',
      }}
    >
      <span
        style={{
          position: 'relative',
          zIndex: 1,
          color: 'var(--text-primary)',
          userSelect: 'none',
          lineHeight: 'inherit',
        }}
      >
        {word}
      </span>

      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'repeating-linear-gradient(90deg, rgba(0,255,65,0.96) 0, rgba(0,255,65,0.96) 10px, rgba(0,255,65,0.34) 10px, rgba(0,255,65,0.34) 18px)',
          borderRadius: 1,
          pointerEvents: 'none',
          zIndex: 2,
          WebkitMaskImage:
            'radial-gradient(circle var(--radius) at var(--mouse-x) var(--mouse-y), transparent 0%, transparent 98%, black 100%)',
          maskImage:
            'radial-gradient(circle var(--radius) at var(--mouse-x) var(--mouse-y), transparent 0%, transparent 98%, black 100%)',
        }}
      />
    </span>
  );
}

function NormalValue({ value, redactions = [] }) {
  const text = String(value ?? '');

  if (!redactions.length) {
    return <span>{text}</span>;
  }

  const escaped = redactions
    .slice()
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp);

  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex).filter(Boolean);

  return (
    <span style={{ lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
      {parts.map((part, index) => {
        const isSensitive = redactions.some(
          (k) => k.toLowerCase() === part.toLowerCase()
        );

        return isSensitive ? (
          <RedactedPhrase key={index} word={part} radius={100} />
        ) : (
          <span key={index}>{part}</span>
        );
      })}
    </span>
  );
}

function ProfilePhoto({ mouse, onMove, onLeave }) {
  const maskStyle = mouse.active
    ? {
        WebkitMaskImage: `radial-gradient(circle ${PHOTO_RADIUS}px at ${mouse.x}px ${mouse.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 42%, rgba(0,0,0,0) 68%, rgba(0,0,0,0) 100%)`,
        maskImage: `radial-gradient(circle ${PHOTO_RADIUS}px at ${mouse.x}px ${mouse.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 42%, rgba(0,0,0,0) 68%, rgba(0,0,0,0) 100%)`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
      }
    : {
        opacity: 0,
      };

  return (
    <div
      className="profile-photo-frame"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ position: 'relative' }}
    >
      <img
        src={OVERLAY_IMAGE}
        alt="Operative overlay"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'sepia(0.3) hue-rotate(80deg) brightness(0.68)',
          zIndex: 1,
        }}
      />

      <img
        src={BASE_IMAGE}
        alt="Operative base"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'sepia(0.12) hue-rotate(80deg) brightness(0.92)',
          zIndex: 2,
          transition: 'opacity 120ms ease',
          ...maskStyle,
        }}
      />

      <div className="profile-photo-corner tl" />
      <div className="profile-photo-corner tr" />
      <div className="profile-photo-corner bl" />
      <div className="profile-photo-corner br" />
    </div>
  );
}

export default function Profile() {
  const [photoMouse, setPhotoMouse] = useState({
    x: -999,
    y: -999,
    active: false,
  });

  const handlePhotoMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPhotoMouse({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }, []);

  const handlePhotoLeave = useCallback(() => {
    setPhotoMouse((prev) => ({ ...prev, active: false }));
  }, []);

  const nameParts = splitName(PROFILE.name);

  return (
    <div className="section-fade-in">
      <SectionHeader
        tag="F-01 // OPERATIVE DOSSIER"
        title="OPERATIVE FILE"
        subtitle="HOVER OVER DOCUMENT TO ILLUMINATE — CLASSIFIED EYES ONLY"
      />

      <div className="profile-flashlight-zone">
        <div className="profile-grid">
          <div className="profile-info-side">
            <div className="profile-info-table">
              {INFO_ROWS.map((row) => (
                <div key={row.key} className="profile-info-row">
                  <span className="profile-info-key">{row.key}</span>

                  <span
                    className="profile-info-val"
                    style={{ position: 'relative', display: 'inline-block' }}
                  >
                    {row.key === 'FULL NAME' ? (
                      <span>
                        {nameParts.firstName}{' '}
                        {nameParts.lastName ? (
                          <RedactedPhrase word={nameParts.lastName} radius={100} />
                        ) : null}
                      </span>
                    ) : (
                      <RedactedPhrase word={String(row.value ?? '')} radius={100} />
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div className="profile-bio" style={{ marginTop: 20 }}>
              <div
                className="label"
                style={{ marginBottom: 8, position: 'relative', zIndex: 10 }}
              >
                ◈ OPERATIVE SUMMARY
              </div>

              <p
                style={{
                  textShadow: 'none',
                  position: 'relative',
                  lineHeight: 1.8,
                  whiteSpace: 'pre-wrap',
                }}
              >
                <NormalValue value={PROFILE.bio} redactions={BIO_REDACTIONS} />
              </p>
            </div>
          </div>

          <div className="profile-photo-wrap">
            <ProfilePhoto
              mouse={photoMouse}
              onMove={handlePhotoMove}
              onLeave={handlePhotoLeave}
            />
          </div>
        </div>
      </div>
    </div>
  );
}