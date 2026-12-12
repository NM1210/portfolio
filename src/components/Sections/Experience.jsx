import React, { useState } from 'react';
import { EXPERIENCE } from '../../data/portfolio';
import { SectionHeader, TechTag } from '../UI';

const TYPE_ICONS = {
  JOB:        '🏢',
  INTERNSHIP: '🔬',
  EDUCATION:  '🎓',
};

function OrgProjects({ projects }) {
  if (!projects || projects.length === 0) {
    return (
      <div style={{ fontSize: 12, color: 'var(--text-muted)', padding: '8px 0' }}>
        — NO DECLASSIFIED PROJECTS ON RECORD —
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {projects.map((p, i) => (
        <div key={i} style={{ paddingLeft: 12, borderLeft: '1px solid var(--border-dim)' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', letterSpacing: 1, marginBottom: 4 }}>
            {p.name}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 6, lineHeight: 1.6 }}>
            {p.desc}
          </div>
          <div>{p.tech.map(t => <TechTag key={t} name={t} />)}</div>
        </div>
      ))}
    </div>
  );
}

export default function Experience() {
  // Each card opens and closes on its own, so several can be open at once.
  const [openNodes, setOpenNodes] = useState(() => new Set());
  const toggle = (id) => setOpenNodes(prev => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <div className="section-fade-in">
      <SectionHeader
        tag="F-04 // OPERATIVE HISTORY"
        title="SERVICE RECORD"
        subtitle="CHRONOLOGICAL — MOST RECENT ASSIGNMENT AT TOP"
      />

      <div className="timeline-alt-container">
        {/* Center spine */}
        <div className="timeline-alt-spine" />

        {EXPERIENCE.map((exp, idx) => {
          const isLeft = idx % 2 === 0; // alternates: left, right, left…
          const isOpen = openNodes.has(exp.id);

          return (
            <div
              key={exp.id}
              className={`timeline-alt-row${isLeft ? ' left' : ' right'}`}
            >
              {/* Card */}
              <div
                className={`timeline-alt-card${isOpen ? ' open' : ''}`}
                onClick={() => toggle(exp.id)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && toggle(exp.id)}
                aria-expanded={isOpen}
              >
                <div className="timeline-year">{exp.year}</div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 18 }}>{TYPE_ICONS[exp.type]}</span>
                  <span className="timeline-org">{exp.org}</span>
                  {exp.isCurrent && <span className="timeline-current-badge">CURRENT</span>}
                </div>

                <div className="timeline-role">
                  {exp.role}&nbsp;·&nbsp;{exp.period}
                </div>

                <div style={{ marginTop: 6, fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.6 }}>
                  {exp.description}
                </div>

                <div style={{ marginTop: 6, fontSize: 11, color: 'var(--text-muted)', letterSpacing: 1 }}>
                  {isOpen ? '▲ COLLAPSE' : `▼ ${exp.projects.length} PROJECT(S)`}
                </div>

                {isOpen && (
                  <div className="timeline-projects-panel" onClick={e => e.stopPropagation()}>
                    <div className="label" style={{ marginBottom: 10 }}>◈ ASSIGNED PROJECTS</div>
                    <OrgProjects projects={exp.projects} />
                  </div>
                )}
              </div>

              {/* Center dot — sits on the spine */}
              <div className={`timeline-alt-dot${isOpen ? ' active' : ''}`} />

              {/* Empty spacer on the opposite side */}
              <div className="timeline-alt-spacer" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
