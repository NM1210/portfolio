import React, { useState, useCallback, useEffect } from 'react';
import { EXTERNAL_LINKS, PROFILE } from '../../data/portfolio';
import { SectionHeader, Loading } from '../UI';
import { fetchGitHubRepos, fetchLeetCodeStats } from '../../utils/networkData';

function GithubPanel({ username, autoLoadKey }) {
  const [repos, setRepos] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRepos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchGitHubRepos(username);
      setRepos(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    if (autoLoadKey == null) return;
    fetchRepos();
  }, [autoLoadKey, fetchRepos]);

  return (
    <div className="network-output">
      <div className="network-output-header">◈ GITHUB — PUBLIC REPOSITORIES</div>
      {!repos && !loading && (
        <button
          onClick={fetchRepos}
          style={{ padding: '8px 20px', border: '1px solid var(--green-dim)',
            color: 'var(--green-bright)', fontSize: 12, letterSpacing: 2 }}
        >
          ▶ RETRIEVE DATA
        </button>
      )}
      {loading && <Loading label="CONNECTING TO GITHUB..." />}
      {error && (
        <div style={{ color: 'var(--red-accent)', fontSize: 12 }}>
          ERR: {error}
          <br />
          <small style={{ color: 'var(--text-muted)' }}>
            Ensure your GitHub username is set in data/portfolio.js
          </small>
        </div>
      )}
      {repos && repos.map(r => (
        <a
          key={r.id}
          href={r.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="repo-item"
          style={{ textDecoration: 'none' }}
        >
          <span className="repo-name">📁 {r.name}</span>
          {r.description && (
            <span className="repo-desc">{r.description}</span>
          )}
          <div className="repo-meta">
            {r.language && <span>⚡ {r.language}</span>}
            <span>★ {r.stargazers_count}</span>
            <span>⑂ {r.forks_count}</span>
            <span>↻ {new Date(r.updated_at).toLocaleDateString()}</span>
          </div>
        </a>
      ))}
    </div>
  );
}

function LeetcodePanel({ username, autoLoadKey }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const stats = await fetchLeetCodeStats(username);
      setData(stats);
    } catch (e) {
      setError(e.message + ' (LeetCode may block CORS — use a proxy in production)');
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    if (autoLoadKey == null) return;
    fetchData();
  }, [autoLoadKey, fetchData]);

  return (
    <div className="network-output">
      <div className="network-output-header">◈ LEETCODE — ALGORITHM TRAINING STATS</div>
      {!data && !loading && (
        <button
          onClick={fetchData}
          style={{ padding: '8px 20px', border: '1px solid var(--green-dim)',
            color: 'var(--green-bright)', fontSize: 12, letterSpacing: 2 }}
        >
          ▶ RETRIEVE DATA
        </button>
      )}
      {loading && <Loading label="CONNECTING TO LEETCODE..." />}
      {error && (
        <div>
          <div style={{ color: 'var(--red-accent)', fontSize: 12 }}>ERR: {error}</div>
          <a
            href={`https://leetcode.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 12, color: 'var(--green-dim)', marginTop: 8, display: 'inline-block' }}
          >
            → Open LeetCode profile directly
          </a>
        </div>
      )}
      {data && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12, marginBottom: 16 }}>
            {[
              { label: 'TOTAL SOLVED', value: data.all ?? 0, color: 'var(--text-primary)' },
              { label: 'RANKING',      value: `#${data.ranking ?? 'N/A'}`, color: 'var(--amber)' },
              { label: 'EASY',   value: data.easy ?? 0, color: 'var(--green-bright)' },
              { label: 'MEDIUM', value: data.medium ?? 0, color: 'var(--amber)' },
              { label: 'HARD',   value: data.hard ?? 0, color: 'var(--red-accent)' },
              { label: 'REPUTATION', value: data.reputation ?? 0, color: 'var(--text-dim)' },
            ].map(s => (
              <div key={s.label} style={{
                background: 'var(--bg-panel)', border: '1px solid var(--border-dim)',
                padding: '12px', textAlign: 'center',
              }}>
                <div style={{ fontSize: 22, fontFamily: 'var(--font-display)', color: s.color }}>
                  {s.value}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: 2, marginTop: 4 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
          <a
            href={`https://leetcode.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 12, color: 'var(--green-dim)', letterSpacing: 1 }}
          >
            → View full profile on LeetCode
          </a>
        </div>
      )}
    </div>
  );
}

function LinkedinPanel({ username }) {
  return (
    <div className="network-output">
      <div className="network-output-header">◈ LINKEDIN — PROFESSIONAL NETWORK</div>
      <div style={{ fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.8, marginBottom: 16 }}>
        LinkedIn's API requires OAuth authentication and is not publicly accessible.<br />
        Direct link to profile:
      </div>
      <a
        href={`https://linkedin.com/in/${username}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          padding: '8px 20px', border: '1px solid var(--green-dim)',
          color: 'var(--green-bright)', fontSize: 12, letterSpacing: 2,
          textDecoration: 'none', display: 'inline-block',
        }}
      >
        ▶ OPEN LINKEDIN PROFILE
      </a>
    </div>
  );
}

const PANELS = {
  github:   (username, autoLoadKey) => <GithubPanel   username={username} autoLoadKey={autoLoadKey} />,
  linkedin: (username) => <LinkedinPanel username={username} />,
  leetcode: (username, autoLoadKey) => <LeetcodePanel username={username} autoLoadKey={autoLoadKey} />,
};

export default function External({ externalFocus }) {
  const [active, setActive] = useState(null);

  const handleClick = (link) => {
    setActive(prev => prev?.id === link.id ? null : link);
  };

  const username = {
    github:   PROFILE.github,
    linkedin: PROFILE.linkedin,
    leetcode: PROFILE.leetcode,
  };

  const focusType = externalFocus?.type;
  const focusRequestId = externalFocus?.requestId;

  useEffect(() => {
    if (!focusType) return;
    const link = EXTERNAL_LINKS.find((item) => item.type === focusType);
    if (link) {
      setActive(link);
    }
  }, [focusType, focusRequestId]);

  return (
    <div className="section-fade-in">
      <SectionHeader
        tag="F-06 // EXTERNAL CONNECTIONS"
        title="NETWORK ACCESS"
        subtitle="SELECT NODE TO ESTABLISH CONNECTION"
      />

      <div className="file-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}>
        {EXTERNAL_LINKS.map(link => (
          <button
            key={link.id}
            className={`file-card${active?.id === link.id ? ' selected' : ''}`}
            onClick={() => handleClick(link)}
            aria-label={`Open ${link.name}`}
          >
            <div className="file-card-icon">{link.icon}</div>
            <div className="file-card-name" style={{ color: 'var(--text-label)', fontSize: 9 }}>
              {link.subtitle}
            </div>
            <div className="file-card-name">{link.name}</div>
          </button>
        ))}
      </div>

      {active && PANELS[active.type] && (
        <div style={{ marginTop: 24 }}>
          {PANELS[active.type](username[active.type], externalFocus?.requestId)}
        </div>
      )}
    </div>
  );
}
