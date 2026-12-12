import React, { useContext } from 'react';
import { AppContext, SECTIONS } from '../../context/AppContext';

const NAV_ITEMS = [
  {
    group: 'OPERATIVE',
    items: [
      { id: SECTIONS.PROFILE,        icon: '👤', label: 'OPERATIVE FILE',    code: 'F-01' },
      { id: SECTIONS.SKILLS,         icon: '⚡', label: 'CAPABILITY MATRIX',  code: 'F-02' },
    ],
  },
  {
    group: 'ASSIGNMENTS',
    items: [
      { id: SECTIONS.PROJECTS,       icon: '🗂️', label: 'MISSION DOSSIERS',  code: 'F-03' },
      { id: SECTIONS.EXPERIENCE,     icon: '📋', label: 'SERVICE RECORD',     code: 'F-04' },
    ],
  },
  {
    group: 'RECORDS',
    items: [
      { id: SECTIONS.CERTIFICATIONS, icon: '🏅', label: 'CLEARANCES',         code: 'F-05' },
      { id: SECTIONS.EXTERNAL,       icon: '🌐', label: 'NETWORK ACCESS',     code: 'F-06' },
    ],
  },
];

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar, activeSection, navigateTo } = useContext(AppContext);
  const mini = !sidebarOpen;

  return (
    <aside className={`sidebar${mini ? ' mini' : ''}`}>

      {/* ── Header with inline collapse/expand button ── */}
      <div className="sidebar-header">
        {!mini && <span className="sidebar-header-label">◈ BUREAU INTERFACE</span>}
        <button
          className="sidebar-collapse-btn"
          onClick={toggleSidebar}
          title={mini ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label="Toggle sidebar"
        >
          {mini ? '▶' : '◀'}
        </button>
      </div>

      {/* ── Nav items ── */}
      <nav className="sidebar-nav" aria-label="Main navigation">
        {NAV_ITEMS.map(group => (
          <div key={group.group} className="sidebar-section-group">
            {!mini && <div className="sidebar-group-label">{group.group}</div>}

            {group.items.map((item, idx) => (
              <div key={item.id} className="sidebar-item-wrapper">
                <button
                  className={`sidebar-item${activeSection === item.id ? ' active' : ''}${mini ? ' mini' : ''}`}
                  style={{ animationDelay: `${idx * 40}ms` }}
                  onClick={() => navigateTo(item.id)}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                  aria-label={item.label}
                >
                  <span className="sidebar-item-icon">{item.icon}</span>
                  {!mini && <span className="sidebar-item-label">{item.label}</span>}
                  {!mini && <span className="sidebar-item-code">{item.code}</span>}
                </button>

                {/* Tooltip shown on hover in mini mode */}
                {mini && (
                  <div className="sidebar-tooltip">
                    <span className="sidebar-tooltip-code">{item.code}</span>
                    {item.label}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </nav>

      {!mini && (
        <div className="sidebar-footer">
          <div>v1.0.0 — CLASSIFIED</div>
          <div style={{ marginTop: 4 }}>NIKUNJ MIGLANI ©</div>
        </div>
      )}
    </aside>
  );
}
