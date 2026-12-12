import React, {
  useContext, useState, useRef, useEffect, useCallback,
} from 'react';
import { AppContext } from '../../context/AppContext';
import { processCommand } from '../../utils/terminalCommands';
import { PROFILE } from '../../data/portfolio';
import Logo from '../UI/Logo';

const BOOT_LINES = [
  { text: '╔══════════════════════════════════════════════╗', type: 'system' },
  { text: '║  NIKUNJ MIGLANI — SECURE TERMINAL v1.0        ║', type: 'system' },
  { text: '║  CLEARANCE LEVEL: AUTHORIZED                 ║', type: 'system' },
  { text: '╚══════════════════════════════════════════════╝', type: 'system' },
  { text: '', type: 'system' },
  { text: '> Establishing encrypted connection...', type: 'info' },
  { text: '> Identity verified.', type: 'info' },
  { text: `> Welcome, ${PROFILE.name}. Clearance: ${PROFILE.clearanceLevel}`, type: 'output' },
  { text: '', type: 'system' },
  { text: 'Type "help" for available commands.', type: 'system' },
];

export default function Terminal() {
  const { terminalOpen, toggleTerminal, terminalHeight, setTerminalHeight, navigateTo, focusExternal } =
    useContext(AppContext);

  const [lines,   setLines]   = useState(BOOT_LINES);
  const [input,   setInput]   = useState('');
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);

  const outputRef  = useRef(null);
  const inputRef   = useRef(null);
  const dragRef    = useRef({ dragging: false, startY: 0, startH: 0 });

  // Auto-scroll to bottom
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  // Focus input when terminal opens
  useEffect(() => {
    if (terminalOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [terminalOpen]);

  const submitCommand = useCallback(async () => {
    const cmd = input.trim();
    if (!cmd) return;

    const inputLine = { text: cmd, type: 'input' };
    setLines(prev => [...prev, inputLine]);

    try {
      const result = await processCommand(cmd, { navigateTo, focusExternal });

      if (result.length === 1 && result[0].type === '__CLEAR__') {
        setLines([]);
      } else {
        setLines(prev => [...prev, ...result]);
      }
    } catch (error) {
      setLines(prev => [...prev, { text: `ERR: ${error.message}`, type: 'error' }]);
    }

    setHistory(h => [cmd, ...h.slice(0, 49)]);
    setHistIdx(-1);
    setInput('');
  }, [input, navigateTo, focusExternal]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      submitCommand();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHistIdx(i => {
        const next = Math.min(i + 1, history.length - 1);
        setInput(history[next] ?? '');
        return next;
      });
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHistIdx(i => {
        const next = Math.max(i - 1, -1);
        setInput(next === -1 ? '' : history[next]);
        return next;
      });
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Simple autocomplete for nav targets
      const completions = ['help', 'nav ', 'go ', 'whois', 'status', 'ls', 'clear',
        'fetch github', 'fetch leetcode', 'skills', 'missions', 'date'];
      const match = completions.find(c => c.startsWith(input));
      if (match) setInput(match);
    }
  }, [submitCommand, history, histIdx, input]);

  // ── Resize drag ──────────────────────────
  const onMouseDown = useCallback((e) => {
    dragRef.current = { dragging: true, startY: e.clientY, startH: terminalHeight };
    e.preventDefault();
  }, [terminalHeight]);

  useEffect(() => {
    const onMove = (e) => {
      if (!dragRef.current.dragging) return;
      const delta = dragRef.current.startY - e.clientY;
      const newH  = Math.max(80, Math.min(window.innerHeight * 0.6, dragRef.current.startH + delta));
      setTerminalHeight(newH);
    };
    const onUp = () => { dragRef.current.dragging = false; };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [setTerminalHeight]);

  const prompt = `${PROFILE.codename}@bureau:~$`;

  return (
    <div
      className="terminal-wrapper"
      style={{ height: terminalOpen ? terminalHeight : 32 }}
    >
      {/* Resize handle — only visible when open */}
      {terminalOpen && (
        <div className="terminal-resize-handle" onMouseDown={onMouseDown} />
      )}

      {/* Title bar */}
      <div className="terminal-titlebar" onClick={toggleTerminal}>
        <span className="terminal-titlebar-label">◈ SECURE TERMINAL</span>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: 1 }}>
          {lines.length} lines
        </span>
        <button className="terminal-toggle-btn" onClick={(e) => { e.stopPropagation(); toggleTerminal(); }}>
          {terminalOpen ? '▼ MINIMIZE' : '▲ EXPAND'}
        </button>
      </div>

      {/* Body */}
      {terminalOpen && (
        <div className="terminal-body">
          <div className="terminal-backdrop" aria-hidden="true">
            <div className="terminal-backdrop-logo-wrap">
              <Logo size={232} className="terminal-backdrop-logo" />
            </div>
          </div>

          <div className="terminal-body-content">
            <div className="terminal-output" ref={outputRef}>
              {lines.map((l, i) => (
                <div key={i} className={`terminal-line ${l.type}-line`}>
                  {l.type === 'input' && (
                    <span className="terminal-prompt-symbol">{prompt}</span>
                  )}
                  <span>{l.text}</span>
                </div>
              ))}
            </div>

            <div className="terminal-input-row" onClick={() => inputRef.current?.focus()}>
              <span className="terminal-prompt">{prompt}</span>
              <input
                ref={inputRef}
                className="terminal-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                aria-label="Terminal input"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
