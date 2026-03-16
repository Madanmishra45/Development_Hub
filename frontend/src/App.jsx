import React, { useState } from 'react'
import Layout from './components/Layout'
import Dashboard from './components/Dashboard'

const Explorer = () => (
  <div className="flex flex-col items-center justify-center h-[60vh]">
    <h2 className="text-3xl font-black text-white mb-4">API Explorer</h2>
    <p className="text-slate-400">Discover and test available API endpoints.</p>
    <div className="mt-8 p-6 bg-slate-900/50 border border-slate-800 rounded-3xl max-w-lg w-full">
      <p className="text-sm text-primary font-mono">GET /api/github/</p>
      <div className="h-px bg-slate-800 my-4"></div>
      <p className="text-sm text-primary font-mono">GET /api/spotify/</p>
      <div className="h-px bg-slate-800 my-4"></div>
      <p className="text-sm text-primary font-mono">GET /api/weather/</p>
    </div>
  </div>
);

const Settings = () => (
  <div className="flex flex-col items-center justify-center h-[60vh]">
    <h2 className="text-3xl font-black text-white mb-4">Settings</h2>
    <p className="text-slate-400">Manage your profile and API integrations.</p>
    <div className="mt-8 grid grid-cols-1 gap-4 w-full max-w-md">
      {['Profile', 'API Keys', 'Notifications', 'Theme'].map(item => (
        <div key={item} className="p-4 bg-slate-900/50 border border-slate-800 rounded-2xl flex justify-between items-center group cursor-pointer hover:border-primary/50 transition-colors">
          <span className="text-white font-bold">{item}</span>
          <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-colors text-slate-500">
            →
          </div>
        </div>
      ))}
    </div>
  </div>
);

function App() {
  const [currentView, setCurrentView] = useState('Dashboard');

  return (
    <Layout currentView={currentView} setCurrentView={setCurrentView}>
      {currentView === 'Dashboard' && <Dashboard />}
      {currentView === 'API Explorer' && <Explorer />}
      {currentView === 'Settings' && <Settings />}
    </Layout>
  )
}

export default App
