import React, { useEffect, useRef, useState } from 'react';
import { SKILLS } from '../../data/portfolio';
import { SectionHeader } from '../UI';

function SkillBar({ name, level }) {
  const [filled, setFilled] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setFilled(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="skill-item" ref={ref}>
      <div className="skill-row">
        <span className="skill-name">{name}</span>
        <span className="skill-pct">{level}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className="skill-bar-fill"
          style={{ width: filled ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const total = SKILLS.reduce((a, c) => a + c.skills.length, 0);

  return (
    <div className="section-fade-in">
      <SectionHeader
        tag="F-02 // CAPABILITY ASSESSMENT"
        title="CAPABILITY MATRIX"
        subtitle={`${total} CAPABILITIES DOCUMENTED — PROFICIENCY LEVELS VERIFIED`}
      />

      <div className="skills-grid">
        {SKILLS.map(cat => (
          <div key={cat.category} className="skill-category">
            <div className="skill-category-title">{cat.category}</div>
            {cat.skills.map(skill => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} />
            ))}
          </div>
        ))}
      </div>

      <div className="h-rule" style={{ marginTop: 28 }} />
      {/* <div style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: 2 }}>
        ⚠ PROFICIENCY LEVELS SELF-ASSESSED. SUBJECT TO OPERATIONAL VERIFICATION.
      </div> */}
    </div>
  );
}
