import React, { createContext, useState, useCallback } from 'react';

export const AppContext = createContext(null);

export const SECTIONS = {
  PROFILE:      'OPERATIVE_FILE',
  SKILLS:       'CAPABILITY_MATRIX',
  PROJECTS:     'MISSION_DOSSIERS',
  EXPERIENCE:   'SERVICE_RECORD',
  CERTIFICATIONS: 'CLEARANCES',
  EXTERNAL:     'NETWORK_ACCESS',
};

export function AppProvider({ children }) {
  const [activeSection, setActiveSection] = useState(SECTIONS.PROFILE);
  const [sidebarOpen, setSidebarOpen]     = useState(true);
  const [terminalOpen, setTerminalOpen]   = useState(true);
  const [terminalHeight, setTerminalHeight] = useState(200);
  const [revealMode, setRevealMode]       = useState(false);
  const [externalFocus, setExternalFocus] = useState({ type: null, requestId: 0 });

  const navigateTo = useCallback((section) => {
    if (Object.values(SECTIONS).includes(section)) {
      setActiveSection(section);
    }
  }, []);

  const focusExternal = useCallback((type) => {
    setActiveSection(SECTIONS.EXTERNAL);
    setExternalFocus((prev) => ({
      type,
      requestId: prev.requestId + 1,
    }));
  }, []);

  const toggleSidebar  = useCallback(() => setSidebarOpen(v => !v), []);
  const toggleTerminal = useCallback(() => setTerminalOpen(v => !v), []);
  const toggleReveal   = useCallback(() => setRevealMode(v => !v), []);

  return (
    <AppContext.Provider value={{
      activeSection, navigateTo,
      sidebarOpen, toggleSidebar, setSidebarOpen,
      terminalOpen, toggleTerminal,
      terminalHeight, setTerminalHeight,
      revealMode, toggleReveal,
      externalFocus, focusExternal,
      SECTIONS,
    }}>
      {children}
    </AppContext.Provider>
  );
}
