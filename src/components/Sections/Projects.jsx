import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../../data/portfolio';
import { SectionHeader, TechTag, StatusBadge } from '../UI';

// ── Live preview ──────────────────────────────────────────────
// The deployed site, rendered at a desktop size and scaled down to fit the panel, so it looks
// like the real thing rather than a cramped mobile layout. It's look-only: the browser draws
// native pop-ups (like a <select>'s menu) at full size, outside the scaled frame, so the frame
// takes no input and a click opens the real app in a new tab instead.
const LIVE_WIDTH = 1440;
const LIVE_HEIGHT = 900;

function LivePreview({ url, title }) {
  const boxRef = useRef(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const fit = () => setScale(Math.min(box.clientWidth / LIVE_WIDTH, box.clientHeight / LIVE_HEIGHT));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      ref={boxRef}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="proj-live-box"
      aria-label={`Open the ${title} live demo`}
    >
      {scale > 0 && (
        <iframe
          src={url}
          title={`Live preview of ${title}`}
          className="proj-live-frame"
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          sandbox="allow-scripts allow-same-origin"
          style={{ width: LIVE_WIDTH, height: LIVE_HEIGHT, transform: `translate(-50%, -50%) scale(${scale})` }}
        />
      )}
      <span className="proj-live-hint">▶ OPEN LIVE DEMO</span>
    </a>
  );
}

// ── Preview panel ─────────────────────────────────────────────
function ProjectPreview({ project }) {
  if (!project) {
    return (
      <div className="proj-preview-empty">
        <span>◈</span>
        <p>SELECT A MISSION FILE TO VIEW DOSSIER</p>
      </div>
    );
  }

  return (
    <div className="proj-preview-panel">
      <div className="proj-preview-label">
        ◈ MISSION PREVIEW — {project.codename}
      </div>

      <div className="proj-preview-media">
        {project.previewType === 'live' && project.liveUrl ? (
          <LivePreview key={project.liveUrl} url={project.liveUrl} title={project.name} />
        ) : project.previewType === 'image' && project.preview && project.liveUrl ? (
          // Same frame as a live preview: fills the panel, and a click opens the app.
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="proj-live-box"
            aria-label={`Open the ${project.name} live demo`}
          >
            <img src={project.preview} alt={`Preview of ${project.name}`} className="proj-live-image" />
            <span className="proj-live-hint">▶ OPEN LIVE DEMO</span>
          </a>
        ) : project.preview ? (
          project.previewType === 'video' ? (
            <video src={project.preview} controls className="proj-preview-img" />
          ) : (
            <img
              src={project.preview}
              alt={`Preview of ${project.name}`}
              className="proj-preview-img"
            />
          )
        ) : project.liveUrl ? (
          <iframe
            src={project.liveUrl}
            title={project.name}
            className="proj-preview-iframe"
            sandbox="allow-scripts allow-same-origin"
          />
        ) : (
          <div className="proj-preview-nofile">
            <span style={{ fontSize: 48 }}>{project.icon}</span>
            <p>NO PREVIEW AVAILABLE</p>
          </div>
        )}
      </div>

      <div className="proj-preview-actions">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="proj-action-btn primary">
            ▶ LIVE PREVIEW
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="proj-action-btn secondary">
            ⌥ SOURCE CODE
          </a>
        )}
      </div>
    </div>
  );
}

// ── Details panel ─────────────────────────────────────────────
function ProjectDetails({ project }) {
  if (!project) return null;

  return (
    <div className="proj-details-panel">
      <div className="proj-details-header">
        <div>
          <div className="label" style={{ marginBottom: 4 }}>PROJECT NAME</div>
          <div className="proj-details-name">{project.name}</div>
        </div>
        <StatusBadge status={project.status} />
      </div>

      <hr className="h-rule" />

      <div className="proj-details-row">
        <span className="proj-details-key">CLASSIFICATION</span>
        <span className="proj-details-val">{project.classification}</span>
      </div>

      <div className="proj-details-section">
        <div className="label" style={{ marginBottom: 8 }}>MISSION BRIEF</div>
        <p className="proj-details-desc">{project.description}</p>
      </div>

      <div className="proj-details-section">
        <div className="label" style={{ marginBottom: 8 }}>TECHNOLOGIES DEPLOYED</div>
        <div>{project.tech.map(t => <TechTag key={t} name={t} />)}</div>
      </div>
    </div>
  );
}

// ── MAIN COMPONENT ────────────────────────────────────────────
export default function Projects() {
  const [selected, setSelected] = useState(null);

  const handleSelect = (project) => {
    setSelected(prev => prev?.id === project.id ? null : project);
  };

  return (
    <div className="section-fade-in">
      <SectionHeader
        tag="F-03 // MISSION ARCHIVE"
        title="MISSION DOSSIERS"
        subtitle={`${PROJECTS.length} OPERATIONS DOCUMENTED — SELECT FILE TO ACCESS`}
      />

      <div className="proj-quadrant-layout">

        {/* Q1 top-left: file icon grid */}
        <div className="proj-q-cards">
          <div className="file-grid">
            {PROJECTS.map(project => (
              <button
                key={project.id}
                className={`file-card${selected?.id === project.id ? ' selected' : ''}`}
                onClick={() => handleSelect(project)}
                aria-label={`Open ${project.name} dossier`}
              >
                <div className="file-card-icon">{project.icon}</div>
                <div className="file-card-name" style={{ color: 'var(--text-label)', fontSize: 9, letterSpacing: 1 }}>
                  {project.codename}
                </div>
                <div className="file-card-name">{project.name}</div>
                <div style={{ marginTop: 4 }}>
                  <StatusBadge status={project.status} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Q2+Q4 right: preview spanning both rows */}
        <div className="proj-q-preview">
          <ProjectPreview project={selected} />
        </div>

        {/* Q3 bottom-left: details */}
        <div className="proj-q-details">
          {selected
            ? <ProjectDetails project={selected} />
            : <div className="proj-details-hint">◈ SELECT A MISSION FILE ABOVE TO VIEW FULL DOSSIER</div>
          }
        </div>

      </div>
    </div>
  );
}