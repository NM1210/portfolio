import { SECTIONS } from '../context/AppContext';
import { PROFILE, PROJECTS, EXPERIENCE, SKILLS } from '../data/portfolio';
import { fetchGitHubRepos, fetchLeetCodeStats, formatGitHubRepoLines, formatLeetCodeLines } from './networkData';

// ═══════════════════════════════════════════════
// TERMINAL COMMAND PROCESSOR
// ═══════════════════════════════════════════════

const NAV_ALIASES = {
  'profile':        SECTIONS.PROFILE,
  'op':             SECTIONS.PROFILE,
  'operative':      SECTIONS.PROFILE,
  'skills':         SECTIONS.SKILLS,
  'matrix':         SECTIONS.SKILLS,
  'cap':            SECTIONS.SKILLS,
  'projects':       SECTIONS.PROJECTS,
  'missions':       SECTIONS.PROJECTS,
  'dossiers':       SECTIONS.PROJECTS,
  'experience':     SECTIONS.EXPERIENCE,
  'record':         SECTIONS.EXPERIENCE,
  'history':        SECTIONS.EXPERIENCE,
  'certs':          SECTIONS.CERTIFICATIONS,
  'clearances':     SECTIONS.CERTIFICATIONS,
  'certifications': SECTIONS.CERTIFICATIONS,
  'external':       SECTIONS.EXTERNAL,
  'network':        SECTIONS.EXTERNAL,
  'links':          SECTIONS.EXTERNAL,
};

// Line types: 'output' | 'error' | 'info' | 'system' | 'input'
function line(text, type = 'output') {
  return { text, type };
}

function banner(text) {
  return line(`  ${text}`, 'info');
}

export async function processCommand(cmd, { navigateTo, focusExternal, openModal }) {
  const raw   = cmd.trim();
  const parts = raw.split(/\s+/);
  const verb  = parts[0].toLowerCase();
  const args  = parts.slice(1);

  // ── EMPTY ──────────────────────────────────
  if (!raw) return [];

  // ── HELP ───────────────────────────────────
  if (verb === 'help' || verb === '?') {
    return [
      line(''),
      line('╔══════════════════════════════════════╗', 'system'),
      line('║    NIKUNJ MIGLANI — COMMAND REFERENCE ║', 'system'),
      line('╚══════════════════════════════════════╝', 'system'),
      line(''),
      banner('NAVIGATION'),
      line('  nav <section>        Navigate to a section', 'output'),
      line('  go  <section>        Alias for nav', 'output'),
      line(''),
      banner('SECTIONS'),
      line('  profile | skills | projects | experience', 'output'),
      line('  certs | external', 'output'),
      line(''),
      banner('INFORMATION'),
      line('  whois                Display operative profile', 'output'),
      line('  ls                   List all sections', 'output'),
      line('  status               System status', 'output'),
      line('  skills               Show capability matrix', 'output'),
      line(''),
      banner('FETCH'),
      line('  fetch github         Fetch GitHub repos (opens network access)', 'output'),
      line('  fetch leetcode       Fetch LeetCode stats', 'output'),
      line('  open <url>           Open URL in new tab', 'output'),
      line(''),
      banner('SYSTEM'),
      line('  clear | cls          Clear terminal output', 'output'),
      line('  date                 Current date/time', 'output'),
      line('  echo <text>          Echo text', 'output'),
      line(''),
    ];
  }

  // ── CLEAR ──────────────────────────────────
  if (verb === 'clear' || verb === 'cls') {
    return [{ type: '__CLEAR__' }];
  }

  // ── NAV / GO ───────────────────────────────
  if (verb === 'nav' || verb === 'go' || verb === 'cd') {
    const target = args.join(' ').toLowerCase().replace(/[^a-z]/g, '');
    const section = NAV_ALIASES[target];
    if (section) {
      navigateTo(section);
      return [
        line(`> Navigating to ${section.replace('_', ' ')}...`, 'info'),
      ];
    }
    return [
      line(`ERR: Unknown section "${args.join(' ')}"`, 'error'),
      line('Run "ls" to see available sections.', 'system'),
    ];
  }

  // ── DIRECT SECTION SHORTCUTS ───────────────
  if (NAV_ALIASES[verb]) {
    navigateTo(NAV_ALIASES[verb]);
    return [line(`> Navigating to ${NAV_ALIASES[verb].replace(/_/g, ' ')}...`, 'info')];
  }

  // ── LS ─────────────────────────────────────
  if (verb === 'ls' || verb === 'dir') {
    return [
      line(''),
      line('drwxr-x  OPERATIVE_FILE      [profile]', 'output'),
      line('drwxr-x  CAPABILITY_MATRIX   [skills]', 'output'),
      line('drwxr-x  MISSION_DOSSIERS    [projects]', 'output'),
      line('drwxr-x  SERVICE_RECORD      [experience]', 'output'),
      line('drwxr-x  CLEARANCES          [certs]', 'output'),
      line('drwxr-x  NETWORK_ACCESS      [external]', 'output'),
      line(''),
      line('Type "nav <section>" to navigate.', 'system'),
    ];
  }

  // ── WHOIS ──────────────────────────────────
  if (verb === 'whois') {
    return [
      line(''),
      line(`OPERATIVE    : ${PROFILE.name}`, 'output'),
      line(`CODENAME     : ${PROFILE.codename}`, 'output'),
      line(`DESIGNATION  : ${PROFILE.designation}`, 'output'),
      line(`CLEARANCE    : ${PROFILE.clearanceLevel}`, 'info'),
      line(`STATUS       : ${PROFILE.status}`, 'info'),
      line(`ACTIVE FOR   : ${PROFILE.yearsActive}`, 'output'),
      line(''),
    ];
  }

  // ── STATUS ─────────────────────────────────
  if (verb === 'status') {
    return [
      line(''),
      line('[ NIKUNJ MIGLANI SYSTEM STATUS ]', 'info'),
      line(`  Interface  : ONLINE`, 'output'),
      line(`  Database   : CONNECTED`, 'output'),
      line(`  Encryption : ACTIVE`, 'output'),
      line(`  Operative  : ${PROFILE.status}`, 'output'),
      line(`  Projects   : ${PROJECTS.length} CLASSIFIED`, 'output'),
      line(`  Skills     : ${SKILLS.reduce((a, c) => a + c.skills.length, 0)} CAPABILITIES`, 'output'),
      line(''),
    ];
  }

  // ── FETCH ──────────────────────────────────
  if (verb === 'fetch') {
    const resource = args[0]?.toLowerCase();
    if (resource === 'github') {
      focusExternal?.('github');
      const repos = await fetchGitHubRepos(PROFILE.github);
      return [
        line('> Navigating to NETWORK_ACCESS...', 'info'),
        line('> GitHub node selected in GUI.', 'info'),
        ...formatGitHubRepoLines(repos),
      ];
    }
    if (resource === 'leetcode') {
      focusExternal?.('leetcode');
      const stats = await fetchLeetCodeStats(PROFILE.leetcode);
      return [
        line('> Navigating to NETWORK_ACCESS...', 'info'),
        line('> LeetCode node selected in GUI.', 'info'),
        ...formatLeetCodeLines(stats),
      ];
    }
    return [line(`ERR: Unknown resource "${resource}". Try: github, leetcode`, 'error')];
  }

  // ── OPEN ───────────────────────────────────
  if (verb === 'open') {
    const url = args[0];
    if (!url) return [line('ERR: Specify a URL. Usage: open <url>', 'error')];
    const fullUrl = url.startsWith('http') ? url : `https://${url}`;
    window.open(fullUrl, '_blank', 'noopener,noreferrer');
    return [line(`> Opening ${fullUrl} in new tab...`, 'info')];
  }

  // ── DATE ───────────────────────────────────
  if (verb === 'date') {
    return [line(new Date().toLocaleString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long',
      day: 'numeric', hour: '2-digit', minute: '2-digit',
    }), 'info')];
  }

  // ── ECHO ───────────────────────────────────
  if (verb === 'echo') {
    return [line(args.join(' '), 'output')];
  }

  // ── SKILLS ─────────────────────────────────
  if (verb === 'skills') {
    const lines = [line('')];
    SKILLS.forEach(cat => {
      lines.push(line(`[${cat.category}]`, 'info'));
      cat.skills.forEach(s => {
        const bar = '█'.repeat(Math.round(s.level / 10)) + '░'.repeat(10 - Math.round(s.level / 10));
        lines.push(line(`  ${s.name.padEnd(20)} ${bar} ${s.level}%`, 'output'));
      });
      lines.push(line(''));
    });
    return lines;
  }

  // ── MISSIONS ───────────────────────────────
  if (verb === 'missions' || verb === 'ops') {
    const ls = [line('')];
    PROJECTS.forEach((p, i) => {
      ls.push(line(`[${String(i+1).padStart(3,'0')}] ${p.codename.padEnd(24)} ${p.status}`, 'output'));
    });
    ls.push(line(''));
    ls.push(line('Type "nav projects" to view full dossiers.', 'system'));
    return ls;
  }

  // ── EXPERIENCE ─────────────────────────────
  if (verb === 'record') {
    const ls = [line('')];
    [...EXPERIENCE].reverse().forEach(e => {
      ls.push(line(`${e.year}  ${e.org.padEnd(28)} ${e.role}`, 'output'));
    });
    return ls;
  }

  // ── UNKNOWN ────────────────────────────────
  return [
    line(`ERR: Unrecognized command "${verb}"`, 'error'),
    line('Type "help" for available commands.', 'system'),
  ];
}
