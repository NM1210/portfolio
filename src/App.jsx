import React from 'react';
import { AppProvider } from './context/AppContext';
import TopBar   from './components/Layout/TopBar';
import Sidebar  from './components/Layout/Sidebar';
import MainView from './components/Layout/MainView';
import Terminal from './components/Layout/Terminal';
import './index.css';
import './App.css';

function AppShell() {
  return (
    <div className="app-shell">
      <TopBar />
      <div className="app-body">
        <Sidebar />
        <MainView />
      </div>
      <Terminal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
